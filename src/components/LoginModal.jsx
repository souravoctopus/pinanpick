import { useEffect, useRef, useState } from 'react'
import { signIn, signOut, useUser } from '../auth'

// Login form in a popup, opened from the navbar's user icon.
// When already signed in it shows who is signed in and a Sign Out button.
export default function LoginModal({ onClose }) {
  const user = useUser()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const firstInput = useRef(null)

  // close on Escape, and put the cursor in the first field
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    firstInput.current?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const onSubmit = (e) => {
    e.preventDefault()
    const mail = email.trim()
    if (!/^\S+@\S+\.\S+$/.test(mail)) return setError('Please enter a valid email address.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')
    signIn(mail)
    onClose()
  }

  return (
    <div className="login-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="login-box" role="dialog" aria-modal="true" aria-labelledby="login-title">
        <button type="button" className="login-close" aria-label="Close" onClick={onClose}>
          ×
        </button>

        {user ? (
          <>
            <h2 id="login-title">My Account</h2>
            <p className="login-sub">
              Signed in as <strong>{user.email}</strong>
            </p>
            <button
              type="button"
              className="login-submit"
              onClick={() => {
                signOut()
                onClose()
              }}
            >
              Sign Out
            </button>
          </>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <h2 id="login-title">Sign In</h2>
            <p className="login-sub">Sign in to add trips to your cart.</p>

            <label>
              Email
              <input
                ref={firstInput}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                autoComplete="current-password"
              />
            </label>

            {error && <p className="login-error" role="alert">{error}</p>}

            <button type="submit" className="login-submit">
              Sign In
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
