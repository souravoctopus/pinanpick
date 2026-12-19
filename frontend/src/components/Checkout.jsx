import { useEffect, useState } from 'react'
import { checkout, findPackage, indianStates } from '../data'
import { removeFromCart, setCartQty, useCart } from '../cart'
import { authHeader, isSignedIn, openLogin, signOut, useUser } from '../auth'
import { NavIcon } from './Navbar'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const inr = (n) => '₹ ' + Math.round(n).toLocaleString('en-IN')

const empty = {
  address1: '',
  pincode: '',
  city: '',
  state: '',
}

// Returns { field: 'message' } for every field that is wrong
function validate(f) {
  const e = {}
  if (!f.address1.trim()) e.address1 = 'Please enter your address.'
  if (!/^[1-9]\d{5}$/.test(f.pincode)) e.pincode = 'Enter a valid 6-digit Postal Code.'
  if (!f.city.trim()) e.city = 'Enter a valid city.'
  if (!f.state) e.state = 'Enter a valid state.'
  return e
}

// A text box with its label inside the border, like "Name *"
function Field({ label, required, error, className = '', prefix, ...input }) {
  return (
    <div className={`co-field ${className}${error ? ' has-error' : ''}`}>
      <div className="co-input">
        <input placeholder=" " aria-invalid={!!error} {...input} />
        <span className="co-label">
          {label}
          {required && ' *'}
        </span>
        {prefix && <span className="co-prefix">{prefix}</span>}
      </div>
      {error && <p className="co-error">{error}</p>}
    </div>
  )
}

// Turns { pkg, trip, qty } slugs into the package and trip they name
function resolve({ pkg: pkgSlug, trip: tripSlug, qty }) {
  const pkg = findPackage(pkgSlug)
  const trip = pkg?.trips.find((t) => t.slug === tripSlug)
  return trip && { pkg, trip, qty, url: `/package/${pkg.slug}/${trip.slug}` }
}

export default function Checkout() {
  const params = new URLSearchParams(window.location.search)
  // "Book Now" links name one trip (?pkg=..&trip=..); /checkout alone shows the cart
  const bookNow = params.has('trip')
  const cart = useCart()
  const user = useUser()

  // checkout is for logged-in users only: ask for the login straight away
  useEffect(() => {
    if (!isSignedIn()) openLogin()
  }, [])

  // name and mobile from the users table; the customer cannot change them here
  const [profile, setProfile] = useState(null)
  const [profileError, setProfileError] = useState('')
  const token = user?.token

  useEffect(() => {
    setProfile(null)
    setProfileError('')
    if (!token) return
    let active = true // false once the user changed or left the page
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/api/me`, { headers: authHeader() })
        const data = await res.json().catch(() => ({}))
        if (!active) return
        if (res.status === 401) {
          signOut()
          openLogin()
        } else if (!res.ok || !data.success) {
          setProfileError('Could not load your details. Please refresh the page.')
        } else if (!data.data.mobile) {
          setProfileError('Your account has no mobile number.')
        } else {
          setProfile(data.data)
        }
      } catch {
        if (active) setProfileError('Could not load your details. Please refresh the page.')
      }
    }
    load()
    return () => {
      active = false
    }
  }, [token])

  const startQty = Math.min(Math.max(Number(params.get('qty')) || 1, 1), checkout.maxSeats)
  const [singleQty, setSingleQty] = useState(startQty)
  const [form, setForm] = useState(empty)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const [ordered, setOrdered] = useState(false)

  const [couponOpen, setCouponOpen] = useState(false)
  const [code, setCode] = useState('')
  const [coupon, setCoupon] = useState(null)
  const [couponMsg, setCouponMsg] = useState('')

  const items = bookNow
    ? // older links have no pkg, and were all couple trips
      [resolve({ pkg: params.get('pkg') || 'couple', trip: params.get('trip'), qty: singleQty })].filter(Boolean)
    : cart.map(resolve).filter(Boolean)

  // checked before the empty cart, because a placed order empties the cart
  if (ordered) {
    return (
      <main className="co-page tp-missing" role="status">
        <h1>Thank you! Your order has been received.</h1>
        <p>We'll contact you on {profile?.mobile} to confirm your booking.</p>
        <a href="/#package" className="cp-add"><NavIcon name="package" />More Packages</a>
      </main>
    )
  }

  if (!user) {
    return (
      <main className="co-page tp-missing">
        <h1>Please log in to continue</h1>
        <p>You need to log in before you can book a package.</p>
        <button type="button" className="login-submit orders-login" onClick={openLogin}>Login</button>
      </main>
    )
  }

  if (items.length === 0) {
    return (
      <main className="co-page tp-missing">
        <h1>Your cart is empty</h1>
        <p>Pick a package to book.</p>
        <a href="/#package" className="cp-add"><NavIcon name="package" />Package</a>
      </main>
    )
  }

  const setQty = (item, qty) =>
    bookNow ? setSingleQty(qty) : setCartQty(item.pkg.slug, item.trip.slug, qty)

  const errors = validate(form)
  // show an error once the field was left, or after Place order was pressed
  const err = (name) => (submitted || touched[name] ? errors[name] : undefined)

  const update = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }
  const blur = (e) => setTouched({ ...touched, [e.target.name]: true })
  const bind = (name) => ({ name, value: form[name], onChange: update, onBlur: blur })

  // Bill
  const itemTotal = items.reduce((s, i) => s + i.trip.price * i.qty, 0)
  const couponOff = coupon ? (itemTotal * coupon.off) / 100 : 0
  const afterCoupon = itemTotal - couponOff
  const tax = afterCoupon * checkout.taxRate
  const total = afterCoupon + tax
  const saved = items.reduce((s, i) => s + (i.trip.mrp - i.trip.price) * i.qty, 0) + couponOff

  const applyCoupon = (e) => {
    e.preventDefault()
    const key = code.trim().toUpperCase()
    const found = checkout.coupons[key]
    if (found) {
      setCoupon({ code: key, ...found })
      setCouponMsg('')
    } else {
      setCoupon(null)
      setCouponMsg('This coupon code is not valid.')
    }
  }

  const offers = Object.entries(checkout.coupons)

  // Save the order in the database through the backend (server.js)
  const submit = async (e) => {
    e.preventDefault()
    if (sending || !profile) return
    setSubmitted(true)
    if (Object.keys(errors).length > 0) {
      // jump to the first wrong field
      document.querySelector('.co-form [aria-invalid="true"]')?.focus()
      return
    }

    const round = (n) => Math.round(n * 100) / 100
    setSending(true)
    setSendError('')

    try {
      const res = await fetch(`${API_URL}/api/order`, {
        method: 'POST',
        // the login decides whose My Orders page the order shows on
        headers: { 'Content-Type': 'application/json', ...authHeader() },
        body: JSON.stringify({
          // the server takes the name and mobile from the users table
          address: form.address1.trim(),
          pincode: form.pincode,
          city: form.city.trim(),
          state: form.state,
          // each package carries its own share of the coupon and tax
          items: items.map(({ trip, qty }) => {
            const net = trip.price * qty * (1 - (coupon ? coupon.off : 0) / 100)
            const itemTax = round(net * checkout.taxRate)
            return {
              item_name: trip.name,
              price: trip.price,
              quantity: qty,
              tax: itemTax,
              total_amount: round(net + itemTax),
              img: trip.image,
            }
          }),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.status === 401) {
        signOut()
        openLogin()
      }
      if (!res.ok || !data.success) throw new Error(data.message || 'Something went wrong')

      setOrdered(true)
      if (!bookNow) items.forEach((i) => removeFromCart(i.pkg.slug, i.trip.slug))
      window.scrollTo(0, 0)
    } catch (err) {
      // fetch throws a TypeError when the server can't be reached
      setSendError(err instanceof TypeError ? 'Could not place your order. Please try again.' : err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="co-page co-review">
      <nav className="co-crumbs" aria-label="Breadcrumb">
        <a href={items[0].url}>Package</a>
        <span>›</span>
        <span>Review Order</span>
      </nav>

      <header className="co-title">
        <h1>Review your order</h1>
        <p className="co-muted">Fill in your details and we'll contact you to confirm the trip.</p>
      </header>

      <form className="co-layout" onSubmit={submit} noValidate>
        {/* ---------- Left: details ---------- */}
        <div className="co-form">
          <section className="co-box">
            <div className="co-box-head">
              <h2>Contact details</h2>
              <p className="co-muted">We'll confirm your booking on this number</p>
            </div>
            <div className="co-row co-row-2">
              <Field label="Name" readOnly value={profile?.name ?? ''} />
              <Field
                label="Mobile Number"
                type="tel"
                prefix="+91"
                readOnly
                value={profile?.mobile ?? ''}
              />
            </div>
            {profileError && <p className="co-error" role="alert">{profileError}</p>}
          </section>

          <section className="co-box">
            <div className="co-box-head">
              <h2>Address</h2>
              <p className="co-muted">Where the customer lives</p>
            </div>

            <div className="co-row">
              <Field label="Address Line" required error={err('address1')} autoComplete="address-line1" {...bind('address1')} />
            </div>

            <div className="co-row co-row-3">
              <Field
                label="Pincode"
                required
                inputMode="numeric"
                maxLength={6}
                autoComplete="postal-code"
                error={err('pincode')}
                {...bind('pincode')}
              />
              <Field label="City" required autoComplete="address-level2" error={err('city')} {...bind('city')} />

              <div className={`co-field${err('state') ? ' has-error' : ''}`}>
                <div className="co-input co-select">
                  <select aria-invalid={!!err('state')} {...bind('state')} className={form.state ? 'filled' : ''}>
                    <option value="" disabled hidden />
                    {indianStates.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <span className="co-label">State *</span>
                </div>
                {err('state') && <p className="co-error">{err('state')}</p>}
              </div>
            </div>
          </section>
        </div>

        {/* ---------- Right: order summary ---------- */}
        <aside className="co-summary co-box">
          <div className="co-sum-head">
            <h2>Order summary</h2>
            <span className="co-muted">{items.length} {items.length === 1 ? 'item' : 'items'}</span>
          </div>

          {items.map((item) => {
            const { pkg, trip, qty } = item
            return (
              <div key={item.url} className="co-item">
                <img src={trip.image} alt="" />
                <div>
                  <a href={item.url} className="co-item-name">{trip.name}</a>
                  <span className="co-muted co-small">{inr(trip.price)} per seat</span>
                </div>
                <div className="co-item-foot">
                  <div className="co-qty">
                    <button type="button" onClick={() => setQty(item, qty - 1)} disabled={qty <= 1} aria-label="One seat less">−</button>
                    <span aria-live="polite">{qty}</span>
                    <button type="button" onClick={() => setQty(item, qty + 1)} disabled={qty >= checkout.maxSeats} aria-label="One seat more">+</button>
                  </div>
                  {bookNow ? (
                    <a href={`/package/${pkg.slug}`} className="co-remove">Remove</a>
                  ) : (
                    <button type="button" className="co-remove" onClick={() => removeFromCart(pkg.slug, trip.slug)}>
                      Remove
                    </button>
                  )}
                  <strong>{inr(trip.price * qty)}</strong>
                </div>
              </div>
            )
          })}

          <div className="co-coupon">
            <div className="co-coupon-head">
              <span>Have a coupon?</span>
              <button type="button" className="co-link" aria-expanded={couponOpen} onClick={() => setCouponOpen(!couponOpen)}>
                {couponOpen ? 'Close' : 'Apply coupon'}
              </button>
            </div>

            {couponOpen && (
              <div className="co-coupon-body">
                <div className="co-coupon-form">
                  <input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && applyCoupon(e)}
                    placeholder="Enter coupon code"
                    aria-label="Coupon code"
                  />
                  <button type="button" onClick={applyCoupon}>Apply</button>
                </div>
                {couponMsg && <p className="co-error">{couponMsg}</p>}
                {offers.length === 0 ? (
                  <p className="co-muted co-small">No offers available right now.</p>
                ) : (
                  <ul className="co-offers">
                    {offers.map(([c, o]) => (
                      <li key={c}>
                        <b>{c}</b> — {o.label}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {coupon && (
              <p className="co-applied">
                <b>{coupon.code}</b> applied — {coupon.label}
                <button type="button" className="co-link co-link-remove" onClick={() => setCoupon(null)}>Remove</button>
              </p>
            )}
          </div>

          <div className="co-bill">
            <div className="co-bill-row">
              <span>Item total</span>
              <strong>{inr(itemTotal)}</strong>
            </div>
            {coupon && (
              <div className="co-bill-row co-green">
                <span>Coupon ({coupon.code})</span>
                <strong>− {inr(couponOff)}</strong>
              </div>
            )}
            {checkout.taxRate > 0 && (
              <div className="co-bill-row">
                <span>Tax</span>
                <strong>{inr(tax)}</strong>
              </div>
            )}
            <div className="co-bill-row co-total">
              <span>Total</span>
              <strong>{inr(total)}</strong>
            </div>
          </div>

          {saved > 0 && (
            <p className="co-saved">You save <b>{inr(saved)}</b> on this order</p>
          )}

          <button type="submit" className="co-continue" disabled={sending || !profile}>
            {sending ? 'Placing order...' : 'Place order'}
          </button>
          {sendError && <p className="co-error" role="alert">{sendError}</p>}
          <p className="co-muted co-small co-note">No payment now. We'll contact you to confirm your booking.</p>
        </aside>
      </form>
    </main>
  )
}
