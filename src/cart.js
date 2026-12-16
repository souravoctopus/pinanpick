import { useSyncExternalStore } from 'react'
import { checkout } from './data'
import { isSignedIn, openLogin } from './auth'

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

// Adding a trip that is already in the cart adds one more seat.
// Only signed-in users can add; others get an alert and nothing is added.
export function addToCart(pkg, trip) {
  if (!isSignedIn()) {
    alert('Please sign in to add trips to your cart.')
    openLogin()
    return false
  }
  const found = items.find((i) => same(i, pkg, trip))
  save(
    found
      ? items.map((i) => (i === found ? { ...i, qty: clamp(i.qty + 1) } : i))
      : [...items, { pkg, trip, qty: 1 }]
  )
  return true
}

export function setCartQty(pkg, trip, qty) {
  save(items.map((i) => (same(i, pkg, trip) ? { ...i, qty: clamp(qty) } : i)))
}

export function removeFromCart(pkg, trip) {
  save(items.filter((i) => !same(i, pkg, trip)))
}

export const cartCount = (list) => list.reduce((n, i) => n + i.qty, 0)
