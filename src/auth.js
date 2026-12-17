import { useSyncExternalStore } from 'react'

// Sign-in state, kept in localStorage like the cart.
// There is no server yet: signing in only remembers the user in this browser.
const KEY = 'pinenpick-user'
const listeners = new Set()

function read() {
  try {
    const user = JSON.parse(localStorage.getItem(KEY))
    return user && typeof user === 'object' ? user : null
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

export function signIn(email, name) {
  save(name ? { email, name } : { email })
}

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
