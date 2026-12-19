import { useState } from 'react'
import { site } from '../data'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const tel = (n) =>`tel:${n.replace(/\s/g, '')}`

// Simple line icons (24×24), drawn with the card's accent colour
const icons = {
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z" />
  ),
  landline: (
    <>
      <rect x="3" y="9" width="18" height="12" rx="2" />
      <path d="M7 9V6a5 5 0 0 1 10 0v3" />
      <circle cx="12" cy="15" r="2.5" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 6-10 7L2 6" />
    </>
  ),
  chat: <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z" />,
  office: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="1" />
      <path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" />
    </>
  ),
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
    </>
  ),
}

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

// Filled brand logos (24×24)
const socials = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/61596369493988/videos/2358126001647204/',
    cls: 'fb',
    path: 'M14 8.5V6.6c0-.9.2-1.4 1.6-1.4H17.5V2.1A25 25 0 0 0 14.8 2C12.2 2 10.5 3.6 10.5 6.4v2.1H7.5V12h3v10H14V12h3l.5-3.5z',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/pinenpick2026/',
    cls: 'ig',
    path: 'M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2zM17.1 5.8a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1C3.6 15 3.6 14.7 3.6 12s0-3 .1-4.1c.1-2.7 1.4-4 4.1-4.1 1.1-.1 1.4-.1 4.2-.1zM12 2c-2.7 0-3.1 0-4.1.1C4.2 2.2 2.2 4.2 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.2 3.7 2.2 5.7 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.6-.2 5.7-2.2 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.2-3.6-2.2-5.7-5.8-5.8C15.1 2 14.7 2 12 2z',
  },
  {
    name: 'WhatsApp',
    href: `https://wa.me/${site.whatsapp}`,
    cls: 'wa',
    path: 'M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.68 2.77a9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.43-9.45 9.43zm8.04-17.47A11.3 11.3 0 0 0 12.04.7C5.77.7.67 5.8.67 12.07c0 2 .52 3.96 1.52 5.68L.57 23.7l6.08-1.6a11.33 11.33 0 0 0 5.39 1.37h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.34-8.04z',
  },
]

function ContactCard({ icon, label, wide, children }) {
  return (
    <div className={`ct-card${wide ? ' ct-wide' : ''}`}>
      <span className="ct-icon">
        <Icon name={icon} />
      </span>
      <div>
        <span className="ct-label">{label}</span>
        <div className="ct-value">{children}</div>
      </div>
    </div>
  )
}

export default function Contact() {
  const emptyForm = { name: '', mobile: '', email: '', subject: '', message: '' }
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState({ type: '', text: '' })
  const [sending, setSending] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Send the form data to the backend (server.js)
  async function handleSubmit(e) {
    e.preventDefault()
    setSending(true)
    setStatus({ type: '', text: '' })

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Something went wrong')
      }

      setForm(emptyForm)
      setStatus({ type: 'success', text: 'Thank you! Your message has been sent.' })
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Could not send your message. Please try again.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="features-head">
        <span className="eyebrow" style={{ color: '#000', fontWeight: 700, background: '#fff' }}>Get In Touch</span>
        <h2 className="title">Contact Us</h2>
        <div className="title-bar" />
        <p className="subtitle">We are happy to help you plan your trip. Call, write or message us any time.</p>
      </div>

      <div className="ct-wrap">
        {/* ---- Left: contact details ---- */}
        <div className="ct-cards">
          <ContactCard icon="person" label="Contact Person" wide>
            <span>{site.contactPerson}</span>
          </ContactCard>

          <ContactCard icon="phone" label="Call Us">
            <a href={tel(site.phone1)}>{site.phone1}</a>
            <a href={tel(site.phone2)}>{site.phone2}</a>
          </ContactCard>

          <ContactCard icon="chat" label="WhatsApp">
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
              {site.phone1}
            </a>
            <span className="ct-muted">Quick replies on chat</span>
          </ContactCard>

          <ContactCard icon="landline" label="Landline">
            <a href={tel(site.landline)}>{site.landline}</a>
          </ContactCard>

          <ContactCard icon="mail" label="Email">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </ContactCard>

          <ContactCard icon="office" label="Travel Desk Office" wide>
            <span>{site.office}</span>
          </ContactCard>

          <ContactCard icon="home" label="Homestay" wide>
            <span>{site.homestay}</span>
            <span className="ct-muted">{site.location}</span>
          </ContactCard>

          <div className="ct-card ct-wide ct-follow">
            <span className="ct-label">Follow Us</span>
            <div className="ct-socials">
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} title={s.name} className={`ct-social ct-${s.cls}`}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ---- Right: contact form ---- */}
        <form className="ct-form" onSubmit={handleSubmit}>
          <h3 className="bk-form-title">Send Us a Message</h3>
          <p className="ct-form-note">Fields marked <span className="ct-req">*</span> are required.</p>

          <div className="bk-grid">
            <label className="bk-field">
              <span className="bk-label">Full Name <span className="ct-req">*</span></span>
              <input name="name" placeholder="e.g. Rahul Sharma" value={form.name} onChange={handleChange} required />
            </label>

            <label className="bk-field">
              <span className="bk-label">Mobile <span className="ct-req">*</span></span>
              <input
                name="mobile"
                type="tel"
                placeholder="10-digit mobile number"
                pattern="[0-9+ ]{10,15}"
                value={form.mobile}
                onChange={handleChange}
                required
              />
            </label>

            <label className="bk-field">
              <span className="bk-label">Email <span className="ct-req">*</span></span>
              <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
            </label>

            <label className="bk-field">
              <span className="bk-label">Subject <span className="ct-req">*</span></span>
              <input name="subject" placeholder="e.g. Room availability in March" value={form.subject} onChange={handleChange} required />
            </label>

            <label className="bk-field bk-full">
              <span className="bk-label">Message <span className="ct-req">*</span></span>
              <textarea name="message" rows="5" placeholder="Write your message here..." value={form.message} onChange={handleChange} required />
            </label>
          </div>

          <button type="submit" className="bk-submit ct-submit" disabled={sending}>
            {sending ? 'Sending...' : 'Send Message'}
          </button>

          {status.text && (
            <p
              role="status"
              style={{ marginTop: 12, fontWeight: 600, color: status.type === 'success' ? '#15803d' : '#b91c1c' }}
            >
              {status.text}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
