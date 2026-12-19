import { useEffect, useState } from 'react'
import { authHeader, openLogin, signOut, useUser } from '../auth'
import { packages } from '../data'
import { NavIcon } from './Navbar'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const inr = (n) => '₹ ' + Math.round(Number(n)).toLocaleString('en-IN')
const day = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

// Look the trip up by name to get its page and details.
// Empty if the trip was renamed or removed from data.js.
function findTrip(name) {
  for (const pkg of packages) {
    const trip = pkg.trips.find((t) => t.name === name)
    if (trip) return { pkg, trip, url: `/package/${pkg.slug}/${trip.slug}` }
  }
  return {}
}

const icons = {
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  seats: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </>
  ),
}

// One small detail with its icon, like "1 seat"
function Detail({ icon, children }) {
  return (
    <li>
      <svg viewBox="0 0 24 24" aria-hidden="true">{icons[icon]}</svg>
      {children}
    </li>
  )
}

function OrderCard({ order: o }) {
  const { pkg, trip, url } = findTrip(o.item_name)
  // the image saved with the order; orders made before images were saved use the trip's
  const photo = o.img || trip?.image
  return (
    <li className="orders-card">
      <div className="orders-photo">
        {photo ? <img src={photo} alt="" loading="lazy" /> : <NavIcon name="package" />}
      </div>

      <div className="orders-info">
        <div className="orders-tags">
          {pkg && <span className="orders-tag">{pkg.name}</span>}
          <span className="orders-id">Order #{o.id}</span>
        </div>
        <h2>{url ? <a href={url}>{o.item_name}</a> : o.item_name}</h2>
        <ul className="orders-details">
          {trip?.highlights.Duration && <Detail icon="clock">{trip.highlights.Duration}</Detail>}
          <Detail icon="calendar">Ordered on {day(o.created_at)}</Detail>
          <Detail icon="seats">{o.quantity} {o.quantity === 1 ? 'seat' : 'seats'}</Detail>
        </ul>
      </div>

      <div className="orders-side">
        <div>
          <span className="orders-label">Total amount</span>
          <strong className="orders-total">{inr(o.total_amount)}</strong>
        </div>
        {url && <a href={url} className="orders-view" aria-label={`View trip: ${o.item_name}`}>View Trip</a>}
      </div>
    </li>
  )
}

// My Orders page: packages the signed-in user has ordered, newest first
export default function Orders() {
  const userId = useUser()?.id
  const [orders, setOrders] = useState(null) // null = still loading
  const [error, setError] = useState('')

  useEffect(() => {
    setOrders(null)
    setError('')
    if (!userId) return
    let stale = false // logged out or switched user meanwhile
    fetch(`${API_URL}/api/orders`, { headers: authHeader() })
      .then(async (res) => {
        const data = await res.json()
        if (stale) return
        if (res.status === 401) return signOut() // login expired: show the login prompt
        if (data.success) setOrders(data.data)
        else setError(data.message || 'Could not load your orders')
      })
      .catch(() => !stale && setError('Could not load your orders. Please try again later.'))
    return () => {
      stale = true
    }
  }, [userId])

  if (!userId) {
    return (
      <main className="co-page tp-missing">
        <h1>My Orders</h1>
        <p>Please log in to see your orders.</p>
        <button type="button" className="login-submit orders-login" onClick={openLogin}>Login</button>
      </main>
    )
  }

  if (error || !orders) {
    return (
      <main className="co-page tp-missing">
        <h1>My Orders</h1>
        <p role={error ? 'alert' : 'status'}>{error || 'Loading your orders…'}</p>
      </main>
    )
  }

  if (orders.length === 0) {
    return (
      <main className="co-page tp-missing">
        <h1>You have no orders yet</h1>
        <p>Pick a package to book.</p>
        <a href="/#package" className="cp-add"><NavIcon name="package" />Package</a>
      </main>
    )
  }

  return (
    <main className="co-page">
      <div className="orders-head">
        <h1>My Orders</h1>
        <span>{orders.length} {orders.length === 1 ? 'order' : 'orders'}</span>
      </div>
      <ul className="orders-list">
        {orders.map((o) => (
          <OrderCard key={o.id} order={o} />
        ))}
      </ul>
    </main>
  )
}
