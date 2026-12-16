import { site, tours } from '../data'

const links = [
  { href: '/#home', label: 'Home' },
  { href: '/#features', label: 'Facilities' },
  { href: '/#pricing', label: 'Price' },
  { href: '/#tours', label: 'Tours' },
  { href: '/#booking', label: 'Book Now' },
  { href: '/#contact', label: 'Contact' },
]

// phone numbers for tel: links (keep only digits and +)
const tel = (n) => `tel:${n.replace(/[^\d+]/g, '')}`

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44zm8.04-17.48A11.3 11.3 0 0 0 12.04.69C5.78.69.68 5.79.68 12.05c0 2 .52 3.96 1.52 5.68L.59 23.6l6.02-1.58a11.34 11.34 0 0 0 5.43 1.38h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.03-1.18-5.89-3.33-8.03z" />
    </svg>
  )
}

// Line icons for the contact column (24×24)
const fcIcons = {
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z" />
  ),
  landline: (
    <>
      {/* handset */}
      <path d="M3 8.5C3 6 7 4 12 4s9 2 9 4.5v1a1 1 0 0 1-1 1h-2.5a1 1 0 0 1-1-1V8.5h-9v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      {/* base */}
      <path d="M7.5 12.5h9l2.8 7a1 1 0 0 1-.9 1.5H5.6a1 1 0 0 1-.9-1.5z" />
      {/* dial */}
      <circle cx="12" cy="16.5" r="2" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 6-10 7L2 6" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
}

function FcIcon({ name }) {
  return (
    <svg className="fc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {fcIcons[name]}
    </svg>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <>
      <footer className="footer">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <a href="/#home" className="footer-logo">
              <img src="/images/logo.jpg" alt="Pinenpick logo" />
              <span>{site.brand}</span>
            </a>
            <p className="footer-tagline">Homestay • Tour &amp; Travel</p>
            <p className="footer-about">
              Your home in the hills at {site.homestay}, {site.location}. Comfortable
              stays, home-cooked meals and guided tours across the Himalayas.
            </p>
            <a
              className="footer-cta"
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon /> Chat with us
            </a>
          </div>

          {/* Quick links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tours */}
          <div className="footer-col">
            <h4>Our Tours</h4>
            <ul>
              {tours.map((t) => (
                <li key={t.name}>
                  <a href="/#tours">{t.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Get in Touch</h4>
            <ul className="footer-contact">
              <li>
                <FcIcon name="phone" />
                <div>
                  <span className="fc-label">Phone</span>
                  <a href={tel(site.phone1)}>{site.phone1}</a>
                  <a href={tel(site.phone2)}>{site.phone2}</a>
                </div>
              </li>
              <li>
                <FcIcon name="landline" />
                <div>
                  <span className="fc-label">Landline</span>
                  <a href={tel(site.landline)}>{site.landline}</a>
                </div>
              </li>
              <li>
                <FcIcon name="mail" />
                <div>
                  <span className="fc-label">Email</span>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </div>
              </li>
              <li>
                <FcIcon name="pin" />
                <div>
                  <span className="fc-label">Office</span>
                  <span>{site.office}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} {site.brand}. All rights reserved.</p>
          <a href="/#home" className="back-top">Back to top ↑</a>
        </div>
      </footer>

      {/* Floating WhatsApp button */}
      <a
        className="whatsapp"
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </>
  )
}
