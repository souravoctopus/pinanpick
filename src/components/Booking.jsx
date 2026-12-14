import { useState } from 'react'
import { site } from '../data'

const inclusions = ['Comfortable room stay', '4-time homely meals', 'Bonfire & BBQ evenings', 'Tour & car support']

// Today's date in YYYY-MM-DD, so past dates can't be picked
const today = new Date().toISOString().split('T')[0]

const inr = (n) => `₹${n.toLocaleString('en-IN')}`

// A small − value + control for numbers
function Stepper({ label, value, min = 1, max = 30, unit, onChange }) {
  return (
    <div className="bk-field">
      <span className="bk-label">{label}</span>
      <div className="bk-stepper">
        <button type="button" aria-label={`Decrease ${label}`} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min}>
          −
        </button>
        <span className="bk-stepper-value">
          {value} <small>{unit}{value > 1 ? 's' : ''}</small>
        </span>
        <button type="button" aria-label={`Increase ${label}`} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max}>
          +
        </button>
      </div>
    </div>
  )
}

export default function Booking() {
  // One state object holds every form field
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    days: 3,
    guests: 2,
  })

  // Update the field whose "name" matches the input
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const setNumber = (field) => (value) => setForm({ ...form, [field]: value })

  // Offer: Book 3 days, get 1 day free (every 4th day is free)
  const days = Number(form.days)
  const guests = Number(form.guests)
  const freeDays = Math.floor(days / 4)
  const subtotal = days * guests * site.price
  const discount = freeDays * guests * site.price
  const total = subtotal - discount

  // Open WhatsApp with the booking details already typed
  function handleSubmit(e) {
    e.preventDefault()
    const message =
      `Hello Pinenpick! I want to book ${site.homestay}.\n` +
      `Name: ${form.name}\n` +
      `Phone: ${form.phone}\n` +
      `Check-in: ${form.date}\n` +
      `Days: ${days} (${freeDays} free)\n` +
      `Guests: ${guests}\n` +
      `Estimated total: ${inr(total)}`
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <section id="booking" className="section booking-section">
      <div className="features-head">
        <span className="eyebrow">Reservations</span>
        <h2 className="title">Book Your Stay</h2>
        <div className="title-bar" />
        <p className="subtitle">Pick your dates, see the price instantly, and confirm with us on WhatsApp.</p>
      </div>

      <div className="booking-card">
        {/* ---- Left: summary panel ---- */}
        <aside className="booking-info">
          <p className="bk-info-eyebrow">{site.location}</p>
          <h3>{site.homestay}</h3>
  {/* 
          <div className="bk-rate">
            <strong>{inr(site.price)}</strong>
            <span>per person / night</span>
          </div>
          */}

          <div className="bk-offer">
            <span className="bk-offer-tag">Special Offer</span>
            <p>Book 3 nights, get the 4th night <b>free</b>.</p>
          </div>

          <ul className="bk-inclusions">
            {inclusions.map((item) => (
              <li key={item}>
                <span className="bk-check">✓</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="bk-help">
            <span>Need help booking?</span>
            <a href={`tel:${site.phone1.replace(/\s/g, '')}`}>{site.phone1}</a>
          </div>
        </aside>

        {/* ---- Right: form ---- */}
        <form className="booking-form" onSubmit={handleSubmit}>
          <h3 className="bk-form-title">Guest Details</h3>

          <div className="bk-grid">
            <label className="bk-field">
              <span className="bk-label">Full Name</span>
              <input name="name" placeholder="e.g. Rahul Sharma" value={form.name} onChange={handleChange} required />
            </label>

            <label className="bk-field">
              <span className="bk-label">Phone Number</span>
              <input
                name="phone"
                type="tel"
                placeholder="10-digit mobile number"
                pattern="[0-9+ ]{10,15}"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </label>

            <label className="bk-field bk-full">
              <span className="bk-label">Check-in Date</span>
              <input name="date" type="date" min={today} value={form.date} onChange={handleChange} required />
            </label>

            <Stepper label="Nights" unit="night" value={days} onChange={setNumber('days')} />
            <Stepper label="Guests" unit="guest" value={guests} max={20} onChange={setNumber('guests')} />
          </div>

          {/* ---- Price summary ---- */}
          <div className="bk-summary">
            <div className="bk-row">
              <span>
                {inr(site.price)} × {days} night{days > 1 ? 's' : ''} × {guests} guest{guests > 1 ? 's' : ''}
              </span>
              <span>{inr(subtotal)}</span>
            </div>
            {freeDays > 0 && (
              <div className="bk-row bk-discount">
                <span>Offer: {freeDays} free night{freeDays > 1 ? 's' : ''}</span>
                <span>− {inr(discount)}</span>
              </div>
            )}
            <div className="bk-row bk-total">
              <span>Estimated Total</span>
              <strong>{inr(total)}</strong>
            </div>
            {freeDays === 0 && days === 3 && (
              <p className="bk-hint">Add 1 more night and it's free!</p>
            )}
          </div>

          <button type="submit" className="bk-submit">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.68 2.77a9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.43-9.45 9.43zm8.04-17.47A11.3 11.3 0 0 0 12.04.7C5.77.7.67 5.8.67 12.07c0 2 .52 3.96 1.52 5.68L.57 23.7l6.08-1.6a11.33 11.33 0 0 0 5.39 1.37h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.34-8.04z" />
            </svg>
            Confirm on WhatsApp
          </button>
          <p className="bk-note">No payment now. We'll confirm availability on WhatsApp.</p>
        </form>
      </div>
    </section>
  )
}
