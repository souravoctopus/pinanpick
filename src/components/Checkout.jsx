import { useState } from 'react'
import { checkout, findPackage, indianStates, site } from '../data'
import { removeFromCart, setCartQty, useCart } from '../cart'

const inr = (n) => '₹ ' + Math.round(n).toLocaleString('en-IN')

const empty = {
  name: '',
  mobile: '',
  sameAsContact: true,
  customerName: '',
  customerMobile: '',
  address1: '',
  address2: '',
  pincode: '',
  city: '',
  state: '',
}

// Returns { field: 'message' } for every field that is wrong
function validate(f) {
  const e = {}
  const mobileOk = (v) => /^[6-9]\d{9}$/.test(v.replace(/\s/g, ''))

  if (!f.name.trim()) e.name = 'Please enter Name'
  if (!f.mobile.trim()) e.mobile = 'Please enter Mobile Number'
  else if (!mobileOk(f.mobile)) e.mobile = 'Enter a valid 10-digit mobile number.'

  if (!f.sameAsContact) {
    if (!f.customerName.trim()) e.customerName = 'Enter your full name.'
    if (!mobileOk(f.customerMobile)) e.customerMobile = 'Enter a valid 10-digit mobile number.'
  }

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

  const startQty = Math.min(Math.max(Number(params.get('qty')) || 1, 1), checkout.maxSeats)
  const [singleQty, setSingleQty] = useState(startQty)
  const [form, setForm] = useState(empty)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const [couponOpen, setCouponOpen] = useState(false)
  const [code, setCode] = useState('')
  const [coupon, setCoupon] = useState(null)
  const [couponMsg, setCouponMsg] = useState('')

  const items = bookNow
    ? // older links have no pkg, and were all couple trips
      [resolve({ pkg: params.get('pkg') || 'couple', trip: params.get('trip'), qty: singleQty })].filter(Boolean)
    : cart.map(resolve).filter(Boolean)

  if (items.length === 0) {
    return (
      <main className="co-page tp-missing">
        <h1>Your cart is empty</h1>
        <p>Pick a package to book.</p>
        <a href="/#package" className="cp-add">See packages</a>
      </main>
    )
  }

  const setQty = (item, qty) =>
    bookNow ? setSingleQty(qty) : setCartQty(item.pkg.slug, item.trip.slug, qty)

  const errors = validate(form)
  // show an error once the field was left, or after Continue was pressed
  const err = (name) => (submitted || touched[name] ? errors[name] : undefined)

  const update = (e) => {
    const { name, type, value, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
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

  const submit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    if (Object.keys(errors).length > 0) {
      // jump to the first wrong field
      document.querySelector('.co-form [aria-invalid="true"]')?.focus()
      return
    }

    const guestName = form.sameAsContact ? form.name : form.customerName
    const guestMobile = form.sameAsContact ? form.mobile : form.customerMobile
    const address = [form.address1, form.address2, `${form.city} - ${form.pincode}`, form.state]
      .filter(Boolean)
      .join(', ')

    const lines = [
      `Hello ${site.brand}! I want to book ${items.length === 1 ? 'this package' : 'these packages'}:`,
      ...items.map((i) => `${i.pkg.name}: ${i.trip.name}, ${i.qty} seat${i.qty === 1 ? '' : 's'} × ${inr(i.trip.price)}`),
      coupon && `Coupon: ${coupon.code} (−${inr(couponOff)})`,
      checkout.taxRate > 0 && `Tax: ${inr(tax)}`,
      `Total: ${inr(total)}`,
      '',
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      !form.sameAsContact && `Customer: ${guestName} (${guestMobile})`,
      `Address: ${address}`,
    ].filter((l) => l !== false && l !== null && l !== undefined)

    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank')
  }

  return (
    <main className="co-page">
      <nav className="co-crumbs" aria-label="Breadcrumb">
        <a href={items[0].url}>Package</a>
        <span>›</span>
        <span>Review Order</span>
      </nav>

      <form className="co-layout" onSubmit={submit} noValidate>
        {/* ---------- Left: details ---------- */}
        <div className="co-form">
          <section className="co-box">
            <div className="co-box-head">
              <h2>Contact Details</h2>
              <span className="co-muted">We'll confirm your booking on this number</span>
            </div>
            <div className="co-row co-row-2">
              <Field label="Name" required error={err('name')} autoComplete="name" {...bind('name')} />
              <Field
                label="Mobile Number"
                required
                type="tel"
                inputMode="numeric"
                maxLength={10}
                prefix="🇮🇳 +91"
                autoComplete="tel-national"
                error={err('mobile')}
                {...bind('mobile')}
              />
            </div>
          </section>

          <section className="co-box">
            <div className="co-box-head co-box-head-col">
              <h2>Address</h2>
              <span className="co-muted">Please add your address</span>
            </div>

            <label className="co-check">
              <input type="checkbox" name="sameAsContact" checked={form.sameAsContact} onChange={update} />
              Customer is the same as contact person
            </label>

            {!form.sameAsContact && (
              <div className="co-row co-row-2">
                <Field label="Customer Name" required error={err('customerName')} {...bind('customerName')} />
                <Field
                  label="Mobile Number"
                  required
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  prefix="🇮🇳 +91"
                  error={err('customerMobile')}
                  {...bind('customerMobile')}
                />
              </div>
            )}

            <div className="co-row">
              <Field label="Address Line 1" required error={err('address1')} autoComplete="address-line1" {...bind('address1')} />
            </div>
            <div className="co-row">
              <Field label="Address Line 2" autoComplete="address-line2" {...bind('address2')} />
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
        <aside className="co-summary">
          <div className="co-box co-coupon">
            <div className="co-box-head">
              <h2>Apply Coupon</h2>
              <button type="button" className="co-link" onClick={() => setCouponOpen(!couponOpen)}>
                {couponOpen ? 'Close' : 'View offers'}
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
                <button type="button" className="co-link" onClick={() => setCoupon(null)}>Remove</button>
              </p>
            )}
          </div>

          <div className="co-sum-head">
            <h2>Items</h2>
            <span>{items.length} {items.length === 1 ? 'item' : 'items'}</span>
          </div>
          {items.map((item) => {
            const { pkg, trip, qty } = item
            return (
              <div key={item.url} className="co-box co-item">
                <img src={trip.image} alt="" />
                <div className="co-item-info">
                  <a href={item.url} className="co-item-name">{trip.name}</a>
                  <span className="co-muted co-small">{inr(trip.price)} × {qty}</span>
                  {bookNow ? (
                    <a href={`/package/${pkg.slug}`} className="co-remove">Remove</a>
                  ) : (
                    <button type="button" className="co-remove" onClick={() => removeFromCart(pkg.slug, trip.slug)}>
                      Remove
                    </button>
                  )}
                </div>
                <div className="co-item-right">
                  <strong>{inr(trip.price * qty)}</strong>
                  <div className="co-qty">
                    <button type="button" onClick={() => setQty(item, qty - 1)} disabled={qty <= 1} aria-label="One seat less">−</button>
                    <span aria-live="polite">{qty}</span>
                    <button type="button" onClick={() => setQty(item, qty + 1)} disabled={qty >= checkout.maxSeats} aria-label="One seat more">+</button>
                  </div>
                </div>
              </div>
            )
          })}

          <div className="co-sum-head">
            <h2>Bill Summary</h2>
          </div>
          <div className="co-box co-bill">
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
            <div className="co-saved">
              <span className="co-tick">✓</span>
              <span><b>{inr(saved)}</b> saved so far on this order</span>
            </div>
          )}

          <button type="submit" className="co-continue">Continue</button>
          <p className="co-muted co-small co-note">No payment now. We'll confirm your booking on WhatsApp.</p>
        </aside>
      </form>
    </main>
  )
}
