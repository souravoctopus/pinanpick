import { useEffect, useRef, useState } from 'react'
import { signIn, signOut, useUser } from '../auth'

// Login / Register form in a popup, opened from the navbar's user icon.
// When already signed in it shows who is signed in and a Logout button.
export default function LoginModal({ onClose }) {
  const user = useUser()
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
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
    setPassword('')
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const mail = email.trim()
    const fullName = name.trim()
    if (isRegister && !fullName) return setError('Please enter your name.')
    if (!/^\S+@\S+\.\S+$/.test(mail)) return setError('Please enter a valid email address.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')
    signIn(mail, isRegister ? fullName : undefined)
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
              Logged in as {user.name && <>{user.name}<br /></>}
              <strong>{user.email}</strong>
            </p>
            <button
              type="button"
              className="login-submit"
              onClick={() => {
                signOut()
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
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                />
              </label>
            )}

            <label>
              Email
              <input
                ref={isRegister ? undefined : firstInput}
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
                placeholder={isRegister ? 'At least 6 characters' : 'Your password'}
                autoComplete={isRegister ? 'new-password' : 'current-password'}
              />
            </label>

            {error && <p className="login-error" role="alert">{error}</p>}

            <button type="submit" className="login-submit">
              {isRegister ? 'Register' : 'Continue'}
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
