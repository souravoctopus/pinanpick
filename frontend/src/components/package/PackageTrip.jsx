import { useState } from 'react'
import { findPackage, tripPolicies } from '../../data'
import { addToCart, useCart } from '../../cart'

const inr = (n) => '₹' + n.toLocaleString('en-IN')

function Icon({ name }) {
  const paths = {
    heart: <path d="M12 20.5s-7.5-4.6-9.3-9.4C1.5 7.8 3.6 4.5 7 4.5c2 0 3.5 1.1 5 2.9 1.5-1.8 3-2.9 5-2.9 3.4 0 5.5 3.3 4.3 6.6-1.8 4.8-9.3 9.4-9.3 9.4z" />,
    share: (
      <>
        <circle cx="18" cy="5" r="2.5" />
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="19" r="2.5" />
        <path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </>
    ),
    car: (
      <>
        <path d="M3 13l2-5h14l2 5v5H3z" />
        <circle cx="7.5" cy="18" r="1.5" />
        <circle cx="16.5" cy="18" r="1.5" />
      </>
    ),
    chat: <path d="M4 20l1.5-4A8 8 0 1 1 9 19.4z" />,
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

// One trip page, e.g. /package/couple/lava-lolegaon
export default function PackageTrip({ pkg: pkgSlug, slug }) {
  const pkg = findPackage(pkgSlug)
  const trip = pkg?.trips.find((t) => t.slug === slug)

  const [active, setActive] = useState(0)
  const [liked, setLiked] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)
  const cart = useCart()
  const inCart = cart.some((i) => i.pkg === pkgSlug && i.trip === slug)

  if (!trip) {
    return (
      <main className="tp-page tp-missing">
        <h1>Package not found</h1>
        <p>This trip may have been removed.</p>
        <a href={pkg ? `/package/${pkg.slug}` : '/#package'} className="cp-add">
          {pkg ? `See all ${pkg.name} trips` : 'See all packages'}
        </a>
      </main>
    )
  }

  const off = Math.round(((trip.mrp - trip.price) / trip.mrp) * 100)
  const gallery = trip.gallery?.length ? trip.gallery : [trip.image]

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({ title: trip.name, url })
      } catch {
        // user closed the share sheet
      }
      return
    }
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="tp-page">
      <nav className="cp-crumbs" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span>›</span>
        <a href={`/package/${pkg.slug}`}>{pkg.name}</a>
        <span>›</span>
        <span className="cp-crumb-current">{trip.name}</span>
      </nav>

      <div className="tp-layout">
        {/* Gallery */}
        <div className="tp-gallery">
          <div className="tp-thumbs">
            {gallery.map((src, i) => (
              <button
                key={src + i}
                type="button"
                className={`tp-thumb${i === active ? ' active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}`}
              >
                <img src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          <div className="tp-main-img">
            <img src={gallery[active]} alt={trip.name} />
          </div>
        </div>

        {/* Details */}
        <div className="tp-info">
          <div className="tp-title-row">
            <h1>{trip.name}</h1>
            <div className="tp-actions">
              <button
                type="button"
                className={`tp-icon-btn${liked ? ' liked' : ''}`}
                onClick={() => setLiked(!liked)}
                aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={liked}
              >
                <Icon name="heart" />
              </button>
              <button type="button" className="tp-icon-btn" onClick={share} aria-label="Share this package">
                <Icon name="share" />
              </button>
              {copied && <span className="tp-copied">Link copied</span>}
            </div>
          </div>

          <p className="tp-price">
            <strong>{inr(trip.price)}</strong>
            {trip.mrp > trip.price && (
              <>
                <s>{inr(trip.mrp)}</s>
                <span className="tp-off">{off}%</span>
              </>
            )}
          </p>

          {trip.highlights && (
            <div className="tp-highlights">
              <h2>Highlights</h2>
              <ul>
                {Object.entries(trip.highlights).map(([label, value]) => (
                  <li key={label}>
                    <b>{label}:</b> {value}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="tp-buttons">
            {inCart ? (
              <a href="/checkout" className="tp-btn tp-btn-outline">Go to Cart</a>
            ) : (
              <button type="button" className="tp-btn tp-btn-outline" onClick={() => addToCart(pkg.slug, trip.slug)}>
                Add to Cart
              </button>
            )}
            <a href={`/checkout?pkg=${pkg.slug}&trip=${trip.slug}`} className="tp-btn tp-btn-solid">
              Book Now
            </a>
          </div>

          <ul className="tp-trust">
            <li><Icon name="lock" /> Easy booking</li>
            <li><Icon name="car" /> Pickup &amp; drop</li>
            <li className="tp-wa"><Icon name="chat" /> WhatsApp support</li>
          </ul>

          {trip.days?.length > 0 && (
            <div className={`tp-itinerary${expanded ? ' open' : ''}`}>
              <h2>{trip.intro}</h2>
              <div className="tp-days">
                {trip.days.map((d) => (
                  <div key={d.title} className="tp-day">
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                  </div>
                ))}
              </div>
              <button type="button" className="tp-more" onClick={() => setExpanded(!expanded)}>
                {expanded ? 'Show less ▲' : 'Read full itinerary ▼'}
              </button>
            </div>
          )}
        </div>
      </div>

      <TripPolicies trip={trip} />
    </main>
  )
}

// What's included / not included, booking, cancellation and terms.
// Text comes from tripPolicies in data.js; a trip can override any list.
function TripPolicies({ trip }) {
  const get = (key) => trip[key] ?? tripPolicies[key] ?? []
  const sections = [
    { key: 'booking', title: 'Booking and Payment Process', ordered: true },
    { key: 'cancellation', title: 'Cancellation Policy' },
    { key: 'terms', title: 'Terms & Conditions' },
  ]

  return (
    <section className="tp-policies">
      <div className="tp-incl-grid">
        <div className="tp-card tp-incl">
          <h2>What's Included</h2>
          <ul>
            {get('included').map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <div className="tp-card tp-excl">
          <h2>What's Not Included</h2>
          <ul>
            {get('notIncluded').map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>

      {sections.map(({ key, title, ordered }) => {
        const items = get(key)
        if (!items.length) return null
        const List = ordered ? 'ol' : 'ul'
        return (
          <div key={key} className="tp-card tp-policy">
            <h2>{title}</h2>
            <List>
              {items.map((t) => <li key={t}>{t}</li>)}
            </List>
          </div>
        )
      })}
    </section>
  )
}
