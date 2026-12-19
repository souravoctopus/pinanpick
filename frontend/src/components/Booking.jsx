import { useState } from 'react'
import { site } from '../data'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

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

// Letters only (any language), single spaces between words, 2–50 characters (same rule as server.js)
const NAME_PATTERN = /^(?=.{2,50}$)[\p{L}\p{M}]+(?: [\p{L}\p{M}]+)*$/u

// Drop digits and symbols as the user types
const cleanName = (value) => value.replace(/[^\p{L}\p{M} ]/gu, '').replace(/ {2,}/g, ' ').trimStart()

// Keep digits only, max 10. A pasted +91 or leading 0 is removed first.
const cleanPhone = (value) => value.replace(/[^0-9]/g, '').replace(/^(?:91|0)(?=[0-9]{10}$)/, '').slice(0, 10)

// Fields that are cleaned as the user types
const cleaners = { name: cleanName, phone: cleanPhone }

const emptyForm = { name: '', phone: '', date: '', days: 3, guests: 2 }

export default function Booking() {
  // One state object holds every form field
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState({ type: '', text: '' })
  const [sending, setSending] = useState(false)

  // Update the field whose "name" matches the input
  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: cleaners[name] ? cleaners[name](value) : value })
  }

  const setNumber = (field) => (value) => setForm({ ...form, [field]: value })

  // Offer: Book 3 days, get 1 day free (every 4th day is free)
  const days = Number(form.days)
  const guests = Number(form.guests)
  const freeDays = Math.floor(days / 4)
  const subtotal = days * guests * site.price
  const discount = freeDays * guests * site.price
  const total = subtotal - discount

  // Save the booking in the database through the backend (server.js)
  async function handleSubmit(e) {
    e.preventDefault()

    const name = form.name.trim()
    if (!NAME_PATTERN.test(name)) {
      setStatus({ type: 'error', text: 'Name can contain only letters and spaces (2–50 characters)' })
      return
    }

    setSending(true)
    setStatus({ type: '', text: '' })

    try {
      const res = await fetch(`${API_URL}/api/booking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone: form.phone,
          date: form.date,
          nights: days,
          guests,
          total,
        }),
      })
      const data = await res.json().catch(() => ({}))

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Something went wrong')
      }

      setForm(emptyForm)
      setStatus({ type: 'success', text: 'Thank you! Your booking request has been received.' })
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Could not save your booking. Please try again.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="booking" className="section booking-section">
      <div className="features-head">
        <span className="eyebrow">Reservations</span>
        <h2 className="title">Book Your Stay</h2>
        <div className="title-bar" />
        <p className="subtitle">Pick your dates, see the price instantly, and send us your booking request.</p>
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
              <input name="name" placeholder="e.g. Rahul Sharma" value={form.name} onChange={handleChange} maxLength={50} required />
            </label>

            <label className="bk-field">
              <span className="bk-label">Phone Number</span>
              <input
                name="phone"
                type="tel"
                placeholder="10-digit mobile number"
                inputMode="numeric"
                pattern="[0-9]{10}"
                title="Enter a 10-digit mobile number"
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

          <button type="submit" className="bk-submit" disabled={sending}>
            {sending ? 'Booking...' : 'Book Now'}
          </button>
          {status.text && (
            <p
              role="status"
              style={{ marginTop: 12, fontWeight: 600, color: status.type === 'success' ? '#15803d' : '#b91c1c' }}
            >
              {status.text}
            </p>
          )}
          <p className="bk-note">We'll contact you to confirm availability.</p>
        </form>
      </div>
    </section>
  )
}
