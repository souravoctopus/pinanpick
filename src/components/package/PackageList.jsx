import { useMemo, useState } from 'react'
import { findPackage } from '../../data'
import { addToCart, useCart } from '../../cart'

// Slider limits for the price filter
const PRICE_MIN = 0
const PRICE_MAX = 50000
const STEP = 500

const inr = (n) => '₹' + n.toLocaleString('en-IN')
const discount = (t) => Math.round(((t.mrp - t.price) / t.mrp) * 100)

const sorters = {
  newest: (a, b) => b.id - a.id,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  discount: (a, b) => discount(b) - discount(a),
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20.5s-7.5-4.6-9.3-9.4C1.5 7.8 3.6 4.5 7 4.5c2 0 3.5 1.1 5 2.9 1.5-1.8 3-2.9 5-2.9 3.4 0 5.5 3.3 4.3 6.6-1.8 4.8-9.3 9.4-9.3 9.4z" />
    </svg>
  )
}

// One package page, e.g. /package/couple or /package/family
export default function PackageList({ pkg: pkgSlug }) {
  const pkg = findPackage(pkgSlug)

  // range the slider shows, and the range actually applied to the list
  const [range, setRange] = useState([PRICE_MIN, PRICE_MAX])
  const [applied, setApplied] = useState([PRICE_MIN, PRICE_MAX])
  const [sort, setSort] = useState('newest')
  const [liked, setLiked] = useState([])
  const cart = useCart()
  const inCart = (tripSlug) => cart.some((i) => i.pkg === pkgSlug && i.trip === tripSlug)

  const [min, max] = range

  // search text from the navbar, e.g. /package/couple?q=lava
  const query = (new URLSearchParams(window.location.search).get('q') ?? '').trim().toLowerCase()

  const trips = useMemo(
    () =>
      (pkg?.trips ?? [])
        .filter((t) => t.price >= applied[0] && t.price <= applied[1])
        .filter((t) => !query || t.name.toLowerCase().includes(query))
        .sort(sorters[sort]),
    [pkg, applied, sort, query]
  )

  if (!pkg) {
    return (
      <main className="tp-page tp-missing">
        <h1>Package not found</h1>
        <p>This package may have been removed.</p>
        <a href="/#package" className="cp-add">See all packages</a>
      </main>
    )
  }

  const setMin = (v) => setRange([Math.min(Number(v) || 0, max), max])
  const setMax = (v) => setRange([min, Math.max(Number(v) || 0, min)])

  // slider moves apply straight away; typed values apply on "Go"
  const slideMin = (v) => {
    const next = [Math.min(Number(v), max - STEP), max]
    setRange(next)
    setApplied(next)
  }
  const slideMax = (v) => {
    const next = [min, Math.max(Number(v), min + STEP)]
    setRange(next)
    setApplied(next)
  }

  const clearAll = () => {
    setRange([PRICE_MIN, PRICE_MAX])
    setApplied([PRICE_MIN, PRICE_MAX])
    setSort('newest')
  }

  const toggleLike = (id) =>
    setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))

  const pct = (v) => ((v - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100

  return (
    <main className="cp-page">
      <nav className="cp-crumbs" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span>›</span>
        <span className="cp-crumb-current">{pkg.name}</span>
      </nav>

      <div className="cp-layout">
        {/* Filters */}
        <aside className="cp-filters">
          <div className="cp-filters-head">
            <h3>Filters</h3>
            <button type="button" className="cp-clear" onClick={clearAll}>Clear All</button>
          </div>

          <div className="cp-filter-block">
            <h4>Price Range</h4>

            <div
              className="cp-range"
              style={{ '--from': `${pct(min)}%`, '--to': `${pct(max)}%` }}
            >
              <input
                type="range"
                min={PRICE_MIN}
                max={PRICE_MAX}
                step={STEP}
                value={min}
                onChange={(e) => slideMin(e.target.value)}
                aria-label="Minimum price"
              />
              <input
                type="range"
                min={PRICE_MIN}
                max={PRICE_MAX}
                step={STEP}
                value={max}
                onChange={(e) => slideMax(e.target.value)}
                aria-label="Maximum price"
              />
            </div>

            <form
              className="cp-price-inputs"
              onSubmit={(e) => {
                e.preventDefault()
                setApplied(range)
              }}
            >
              <label>
                Min
                <input type="number" min={PRICE_MIN} value={min} onChange={(e) => setMin(e.target.value)} />
              </label>
              <label>
                Max
                <input type="number" min={PRICE_MIN} value={max} onChange={(e) => setMax(e.target.value)} />
              </label>
              <button type="submit" className="cp-go">Go</button>
            </form>
          </div>
        </aside>

        {/* Results */}
        <section className="cp-results">
          <div className="cp-results-head">
            <h1>{pkg.name}</h1>
            <label className="cp-sort">
              <span>Sort By</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </label>
          </div>

          {pkg.trips.length === 0 ? (
            <p className="cp-empty">
              Trips for this package are coming soon. Contact us to book or ask about dates.
            </p>
          ) : trips.length === 0 ? (
            <p className="cp-empty">
              {query ? `No packages match "${query}".` : 'No packages in this price range.'}{' '}
              {query ? (
                <a href={`/package/${pkg.slug}`} className="cp-clear">Clear search</a>
              ) : (
                <button type="button" className="cp-clear" onClick={clearAll}>Clear filters</button>
              )}
            </p>
          ) : (
            <div className="cp-grid">
              {trips.map((t) => {
                const isLiked = liked.includes(t.id)
                return (
                  <article key={t.id} className="cp-card">
                    <div className="cp-img-wrap">
                      <a href={`/package/${pkg.slug}/${t.slug}`} tabIndex={-1} aria-hidden="true">
                        <img src={t.image} alt="" loading="lazy" />
                      </a>
                      {t.mrp > t.price && <span className="cp-badge">{discount(t)}% off</span>}
                      <button
                        type="button"
                        className={`cp-like${isLiked ? ' liked' : ''}`}
                        onClick={() => toggleLike(t.id)}
                        aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
                        aria-pressed={isLiked}
                      >
                        <HeartIcon />
                      </button>
                    </div>

                    <h3 className="cp-name">
                      <a href={`/package/${pkg.slug}/${t.slug}`}>{t.name}</a>
                    </h3>
                    <p className="cp-price">
                      <strong>{inr(t.price)}</strong>
                      {t.mrp > t.price && <s>{inr(t.mrp)}</s>}
                    </p>
                    {inCart(t.slug) ? (
                      <a href="/checkout" className="cp-add in-cart">Go to Cart</a>
                    ) : (
                      <button type="button" className="cp-add" onClick={() => addToCart(pkg.slug, t.slug)}>
                        Add to Cart
                      </button>
                    )}
                  </article>
                )
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
