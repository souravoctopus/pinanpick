import { useSyncExternalStore } from 'react'
import { checkout, findPackage, packages } from './data'
import { getUser, isSignedIn, openLogin } from './auth'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

// Keep the users_cart table in step with the cart. These run in the
// background; the cart on screen does not wait for them.
function sendCart(method, body) {
  fetch(`${API_URL}/api/cart`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
    .then((res) => res.json())
    .then((data) => !data.success && console.error('Cart not saved:', data.message))
    .catch((err) => console.error('Cart not saved:', err.message))
}

const findTrip = (pkg, trip) => findPackage(pkg)?.trips.find((x) => x.slug === trip)

function saveToServer(pkg, trip, qty) {
  const user = getUser()
  const t = findTrip(pkg, trip)
  if (!user?.id || !t) return
  sendCart('POST', {
    userid: user.id,
    productname: t.name,
    productqty: qty,
    price: t.price,
    img: t.image,
  })
}

function deleteFromServer(pkg, trip) {
  const user = getUser()
  const t = findTrip(pkg, trip)
  if (!user?.id || !t) return
  sendCart('DELETE', { userid: user.id, productname: t.name })
}

// The cart lives in localStorage, so it survives page loads and is shared
// by the navbar badge, the package pages and the checkout page.
// Each item: { pkg: 'couple', trip: 'lava-lolegaon', qty: 1 }
const KEY = 'pinenpick-cart'
const listeners = new Set()

function read() {
  try {
    const items = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(items) ? items : []
  } catch {
    return []
  }
}

// useSyncExternalStore needs the same array back until the cart changes
let items = read()

function save(next) {
  items = next
  localStorage.setItem(KEY, JSON.stringify(next))
  listeners.forEach((l) => l())
}

// keep other open tabs in step
window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return
  items = read()
  listeners.forEach((l) => l())
})

function subscribe(l) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useCart() {
  return useSyncExternalStore(subscribe, () => items)
}

const same = (i, pkg, trip) => i.pkg === pkg && i.trip === trip
const clamp = (n) => Math.min(Math.max(n, 1), checkout.maxSeats)

// The database stores the trip's name; find which package/trip it belongs to
function findByName(name) {
  for (const p of packages) {
    const t = p.trips.find((x) => x.name === name)
    if (t) return { pkg: p.slug, trip: t.slug }
  }
  return null
}

// Replace this browser's cart with the user's cart from the database.
// Called after login, and on page load when already logged in.
export async function loadCartFromServer() {
  const user = getUser()
  if (!user?.id) return
  try {
    const res = await fetch(`${API_URL}/api/cart?userid=${encodeURIComponent(user.id)}`)
    const data = await res.json()
    if (!res.ok || !data.success) throw new Error(data.message)
    if (getUser()?.id !== user.id) return // logged out or switched user meanwhile
    const next = []
    for (const row of data.data) {
      const found = findByName(row.productname)
      if (!found) continue // trip no longer on the site
      const existing = next.find((i) => same(i, found.pkg, found.trip))
      if (existing) existing.qty = clamp(existing.qty + row.productqty)
      else next.push({ ...found, qty: clamp(row.productqty) })
    }
    save(next)
  } catch (err) {
    console.error('Could not load cart:', err.message)
  }
}

// On logout the cart is cleared from this browser (it stays in the database)
export function clearCart() {
  save([])
}

loadCartFromServer()

// Adding a trip that is already in the cart adds one more seat.
// Only signed-in users can add; others get an alert and nothing is added.
export function addToCart(pkg, trip) {
  if (!isSignedIn()) {
    openLogin()
    return false
  }
  const found = items.find((i) => same(i, pkg, trip))
  const qty = found ? clamp(found.qty + 1) : 1
  save(
    found
      ? items.map((i) => (i === found ? { ...i, qty } : i))
      : [...items, { pkg, trip, qty }]
  )
  saveToServer(pkg, trip, qty)
  return true
}

export function setCartQty(pkg, trip, qty) {
  const next = clamp(qty)
  const found = items.find((i) => same(i, pkg, trip))
  if (!found || found.qty === next) return // nothing changed (e.g. already at 1 or max)
  save(items.map((i) => (i === found ? { ...i, qty: next } : i)))
  saveToServer(pkg, trip, next)
}

export function removeFromCart(pkg, trip) {
  save(items.filter((i) => !same(i, pkg, trip)))
  deleteFromServer(pkg, trip)
}

export const cartCount = (list) => list.reduce((n, i) => n + i.qty, 0)
