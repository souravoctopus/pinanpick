import { useSyncExternalStore } from 'react'

// Sign-in state, kept in localStorage like the cart.
// Stores { id, mobile, name, token } from the server's login/register reply.
const KEY = 'pinenpick-user'
const listeners = new Set()

function read() {
  try {
    const user = JSON.parse(localStorage.getItem(KEY))
    // logins saved before the token was stored must log in again
    return user && typeof user === 'object' && user.id && user.token ? user : null
  } catch {
    return null
  }
}

let user = read()

function save(next) {
  user = next
  if (next) localStorage.setItem(KEY, JSON.stringify(next))
  else localStorage.removeItem(KEY)
  listeners.forEach((l) => l())
}

// keep other open tabs in step
window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return
  user = read()
  listeners.forEach((l) => l())
})

function subscribe(l) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useUser() {
  return useSyncExternalStore(subscribe, () => user)
}

export const isSignedIn = () => Boolean(user)

export const getUser = () => user

export function signIn(id, mobile, name, token) {
  save(name ? { id, mobile, name, token } : { id, mobile, token })
}

// Header that proves to the server who is logged in (empty for guests)
export const authHeader = () => (user ? { Authorization: `Bearer ${user.token}` } : {})

export function signOut() {
  save(null)
}

// Ask the navbar to open the login form (e.g. after "please sign in")
const OPEN_EVENT = 'pinenpick:open-login'
export const openLogin = () => window.dispatchEvent(new Event(OPEN_EVENT))
export function onOpenLogin(fn) {
  window.addEventListener(OPEN_EVENT, fn)
  return () => window.removeEventListener(OPEN_EVENT, fn)
}
