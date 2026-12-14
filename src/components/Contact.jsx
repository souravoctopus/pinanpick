import { site } from '../data'

const tel = (n) => `tel:${n.replace(/\s/g, '')}`

// Simple line icons (24×24), drawn with the card's accent colour
const icons = {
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
  return (
    <section id="contact" className="section contact-section">
      <div className="features-head">
        <span className="eyebrow">Get In Touch</span>
        <h2 className="title">Contact Us</h2>
        <div className="title-bar" />
        <p className="subtitle">We are happy to help you plan your trip. Call, write or message us any time.</p>
      </div>

      <div className="ct-wrap">
        {/* ---- Left: contact details ---- */}
        <div className="ct-cards">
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
        </div>

        {/* ---- Right: visiting card + quick actions ---- */}
        <aside className="ct-side">
          <p className="bk-info-eyebrow">{site.brand}</p>
          <h3>Plan your Kalimpong trip with us</h3>

          <img src="/images/card.png" alt={`${site.brand} visiting card`} className="ct-visiting-card" />

          <div className="ct-actions">
            <a href={tel(site.phone1)} className="btn">Call Now</a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="btn ct-btn-wa">
              WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </section>
  )
}
