import { useState } from 'react'

// Small line icons shown before each link in the mobile menu only
const navIcons = {
  home: <path d="M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10" />,
  about: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  facilities: <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8-4.3-4.1 5.9-.9z" />,
  package: (
    <>
      <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
      <path d="M3 8l9 5 9-5M12 13v8" />
    </>
  ),
  price: (
    <>
      <path d="M3 12V4h8l10 10-8 8z" />
      <circle cx="7.5" cy="8.5" r="1.5" />
    </>
  ),
  tours: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  contact: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
}

function NavIcon({ name }) {
  return (
    <span className="nav-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {navIcons[name]}
      </svg>
    </span>
  )
}

export default function Navbar() {
  // true = mobile menu is open
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <a href="/#home" className="logo">
        <img src="/images/logo.jpg" alt="Pinenpick logo" />
        <span className="logo-text">
          <span className="logo-pine">Pinen</span>

          <span className="logo-pick">pick</span>
        </span>
      </a>

      <button className="menu-btn" onClick={() => setOpen(!open)}>
        ☰
      </button>

      {/* dark overlay behind the mobile menu (tap to close) */}
      <div className={open ? 'nav-overlay show' : 'nav-overlay'} onClick={() => setOpen(false)} />

      <nav className={open ? 'nav-links show' : 'nav-links'} onClick={() => setOpen(false)}>
        <a href="/#home"><NavIcon name="home" />Home</a>
        <a href="/#about"><NavIcon name="about" />About</a>
        <a href="/#features"><NavIcon name="facilities" />Facilities</a>
        <a href="/#package"><NavIcon name="package" />Package</a>
        <a href="/#pricing"><NavIcon name="price" />Price</a>
        <a href="/#tours"><NavIcon name="tours" />Tours</a>
        <a href="/#contact"><NavIcon name="contact" />Contact</a>
        <a href="/#booking" className="btn btn-small">Book Now</a>
      </nav>
    </header>
  )
}
