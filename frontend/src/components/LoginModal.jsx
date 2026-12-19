import { useEffect, useRef, useState } from 'react'
import { signIn, signOut, useUser } from '../auth'
import { clearCart, loadCartFromServer } from '../cart'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

// Full name: letters only (any language), single spaces between words, 2–50 characters.
// Keep in sync with NAME_PATTERN in backend/server.js.
const NAME_PATTERN = /^(?=.{2,50}$)[\p{L}\p{M}]+(?: [\p{L}\p{M}]+)*$/u

// "+91 98765 43210", "919876543210" or "9876543210" -> "9876543210"
// Keep in sync with cleanMobile in backend/server.js.
const cleanMobile = (value) =>
  value.replace(/[^0-9]/g, '').replace(/^(?:91|0)(?=[0-9]{10}$)/, '')

// Login / Register form in a popup, opened from the navbar's user icon.
// When already signed in it shows who is signed in and a Logout button.
export default function LoginModal({ onClose }) {
  const user = useUser()
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('') // shown after registering
  const [loading, setLoading] = useState(false)
  const firstInput = useRef(null)
  const isRegister = mode === 'register'

  // close on Escape
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // put the cursor in the first field, also after switching forms
  useEffect(() => {
    firstInput.current?.focus()
  }, [mode])

  const switchMode = (next) => {
    setMode(next)
    setError('')
    setSuccess('')
    setPassword('')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (loading) return
    const mobileNumber = cleanMobile(mobile)
    const fullName = name.trim()
    if (isRegister && !fullName) return setError('Please enter your name.')
    if (isRegister && !NAME_PATTERN.test(fullName))
      return setError('Name can contain only letters and spaces (2–50 characters).')
    if (!/^[6-9][0-9]{9}$/.test(mobileNumber))
      return setError('Please enter a valid 10-digit mobile number.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')

    // Register creates the account, then shows the login form. Login signs in.
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/${isRegister ? 'register' : 'login'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          isRegister
            ? { name: fullName, mobile: mobileNumber, password }
            : { mobile: mobileNumber, password }
        ),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.success) {
        setError(
          data.message ||
            (isRegister ? 'Could not create your account.' : 'Could not log you in.') +
              ' Please try again.'
        )
        return
      }
      if (isRegister) {
        // the mobile number stays filled in, so only the password is needed
        switchMode('login')
        setSuccess('Account created successfully. Please log in.')
        return
      }
      signIn(data.data.id, data.data.mobile, data.data.full_name, data.data.token)
      loadCartFromServer()
      onClose()
    } catch {
      setError('Could not reach the server. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="login-box" role="dialog" aria-modal="true" aria-labelledby="login-title">
        <button type="button" className="login-close" aria-label="Close" onClick={onClose}>
          ×
        </button>

        {user ? (
          <>
            <h2 id="login-title">My Profile</h2>
            <p className="login-sub">
              Logged in as {user.name && <>{user.name}<br /></>}
              {user.mobile && <strong>+91 {user.mobile}</strong>}
            </p>
            <button
              type="button"
              className="login-submit"
              onClick={() => {
                signOut()
                clearCart()
                onClose()
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <h2 id="login-title">{isRegister ? 'Register' : 'Login'}</h2>
            <p className="login-sub">
              {isRegister ? 'Create an account to save your package' : 'Login to save your package'}
            </p>

            {isRegister && (
              <label>
                Full name
                <input
                  ref={firstInput}
                  type="text"
                  value={name}
                  // drop anything that is not a letter or space as the user types
                  onChange={(e) =>
                    setName(e.target.value.replace(/[^\p{L}\p{M} ]/gu, '').replace(/ {2,}/g, ' '))
                  }
                  placeholder="Your name"
                  autoComplete="name"
                  maxLength={50}
                />
              </label>
            )}

            <label>
              Phone number
              <input
                ref={isRegister ? undefined : firstInput}
                type="tel"
                inputMode="tel"
                value={mobile}
                // digits, spaces and + only, so "+91 98765 43210" can be typed or pasted
                onChange={(e) => setMobile(e.target.value.replace(/[^0-9+ ]/g, ''))}
                placeholder="+91"
                autoComplete="tel"
                maxLength={16}
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isRegister ? 'At least 6 characters' : 'Your password'}
                autoComplete={isRegister ? 'new-password' : 'current-password'}
              />
            </label>

            {success && <p className="login-success" role="status">{success}</p>}
            {error && <p className="login-error" role="alert">{error}</p>}

            <button type="submit" className="login-submit" disabled={loading}>
              {loading
                ? isRegister
                  ? 'Creating account…'
                  : 'Logging in…'
                : isRegister
                  ? 'Register'
                  : 'Continue'}
            </button>

            <p className="login-switch">
              {isRegister ? (
                <>
                  Already have an account?{' '}
                  <button type="button" className="login-link" onClick={() => switchMode('login')}>
                    Login
                  </button>
                </>
              ) : (
                <>
                  Don't have an account? Please{' '}
                  <button type="button" className="login-link" onClick={() => switchMode('register')}>
                    Register
                  </button>
                </>
              )}
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
