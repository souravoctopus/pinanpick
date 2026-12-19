import { useEffect, useRef, useState } from 'react'
import { signOut, useUser } from '../auth'
import { clearCart } from '../cart'

// User icon in the navbar. Signed out it opens the login form (onLogin);
// signed in it opens a dropdown with Profile, Orders and Logout.
export default function UserMenu({ onLogin, onProfile }) {
  const user = useUser()
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const button = useRef(null)

  // close on Escape or a click outside the menu
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    const onDown = (e) => !box.current?.contains(e.target) && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <div className="user-menu" ref={box}>
      <button
        ref={button}
        type="button"
        className={user ? 'pkg-nav-icon signed-in' : 'pkg-nav-icon'}
        aria-label={user ? `Account, signed in as ${user.name || user.mobile}` : 'Sign up'}
        aria-expanded={user ? open : undefined}
        onClick={() => (user ? setOpen(!open) : onLogin())}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      </button>

      {user && open && (
        <div className="user-dropdown">
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              onProfile()
            }}
          >
            Profile
          </button>
          <a href="/orders">Orders</a>
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              signOut()
              clearCart()
            }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  )
}
