import { useState } from "react";
import "./PickupDrop.css";
import {
  ArrowRight,
  Car,
  Clock,
  Home,
  MapPin,
  MessageCircle,
  Mountain,
  Plane,
  TrainFront,
  Users,
} from "lucide-react";
import { site } from "../data";

const services = [
  {
    icon: TrainFront,
    name: "NJP Station",
    description: "Transfers between New Jalpaiguri railway station and the homestay.",
  },
  {
    icon: Plane,
    name: "Bagdogra Airport",
    description: "Airport pickup and drop, planned around your flight time.",
  },
  {
    icon: MapPin,
    name: "Siliguri",
    description: "Pickup and drop from your hotel, home or bus stand in Siliguri.",
  },
  {
    icon: Mountain,
    name: "Hill Transfers",
    description: "Cars between Kalimpong, Lava, Lolegaon, Darjeeling and Gangtok.",
  },
];

// SAMPLE vehicles and stock photos: change these to the cars you really offer
const vehicles = [
  {
    name: "Hatchback",
    seats: "Up to 3 guests",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=700",
  },
  {
    name: "SUV",
    seats: "Up to 4 guests",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=700",
  },
  {
    name: "Large SUV",
    seats: "Up to 7 guests",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=700",
  },
  {
    name: "Group Bus",
    seats: "Large groups",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=700",
  },
];

const places = [
  "NJP Railway Station",
  "Bagdogra Airport",
  "Siliguri",
  "New Rishap Inn Homestay",
  "Kalimpong",
  "Lava",
  "Lolegaon",
  "Darjeeling",
  "Gangtok",
];

// Today's local date in YYYY-MM-DD, so past dates can't be picked
const today = new Date().toLocaleDateString("en-CA");

const emptyForm = {
  name: "",
  phone: "",
  from: "",
  to: "",
  date: "",
  time: "",
  guests: "2",
  vehicle: "",
  notes: "",
};

function PickupDrop() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError("");
  };

  // Opens WhatsApp with the trip details filled in
  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.from === form.to) {
      setError("Pickup and drop locations must be different.");
      return;
    }

    const message = [
      `Hi ${site.brand}, I want to book a pickup & drop.`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone}`,
      `From: ${form.from}`,
      `To: ${form.to}`,
      `Date: ${form.date}`,
      `Time: ${form.time}`,
      `Guests: ${form.guests}`,
      `Vehicle: ${form.vehicle || "Any"}`,
      form.notes.trim() && `Notes: ${form.notes.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="pd-page">

      {/* Hero Section */}
      <section className="pd-hero">
        <div className="pd-container">
          <span className="pd-tag">COMFORTABLE CAR TRANSFERS</span>
          <h1>Pickup & Drop Service</h1>
          <p>
            Travel between NJP, Bagdogra, Siliguri and the hills
            without worrying about finding a car.
          </p>
          <a href="#pd-booking" className="pd-btn">
            Book a Ride <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Services */}
      <section className="pd-services">
        <div className="pd-container">
          <div className="pd-heading">
            <span className="pd-subtitle">WHERE WE GO</span>
            <h2>Our Transfer Services</h2>
          </div>

          <div className="pd-service-grid">
            {services.map(({ icon: Icon, name, description }) => (
              <div className="pd-service-card" key={name}>
                <div className="pd-icon">
                  <Icon />
                </div>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section className="pd-section">
        <div className="pd-container">
          <div className="pd-heading">
            <span className="pd-subtitle">CHOOSE YOUR RIDE</span>
            <h2>Vehicles for Every Group</h2>
            <p>Photos are for reference. The car depends on availability.</p>
          </div>

          <div className="pd-vehicle-grid">
            {vehicles.map((vehicle) => (
              <div className="pd-vehicle-card" key={vehicle.name}>
                <img src={vehicle.image} alt={vehicle.name} loading="lazy" />
                <div className="pd-vehicle-content">
                  <h3>{vehicle.name}</h3>
                  <p>
                    <Users size={16} /> {vehicle.seats}
                  </p>
                  <a
                    href="#pd-booking"
                    onClick={() =>
                      setForm((current) => ({ ...current, vehicle: vehicle.name }))
                    }
                  >
                    Select Vehicle <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="pd-why">
        <div className="pd-container">
          <div className="pd-heading">
            <span className="pd-subtitle">WHY PINENPICK</span>
            <h2>An Easy Start to Your Trip</h2>
          </div>

          <div className="pd-why-grid">
            <div>
              <Clock />
              <h3>Planned Around You</h3>
              <p>Share your train or flight time and we plan the pickup for it.</p>
            </div>
            <div>
              <Car />
              <h3>Private Car</h3>
              <p>Travel with your own group, at your own pace.</p>
            </div>
            <div>
              <Home />
              <h3>Stay & Travel Together</h3>
              <p>Book your homestay and your car with one team.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="pd-section" id="pd-booking">
        <div className="pd-container">
          <div className="pd-heading">
            <span className="pd-subtitle">BOOK YOUR RIDE</span>
            <h2>Request a Pickup or Drop</h2>
            <p>Send your details on WhatsApp and we will confirm the car and price.</p>
          </div>

          <form className="pd-booking-form" onSubmit={handleSubmit}>
            <div className="pd-form-grid">
              <div className="pd-field">
                <label htmlFor="pd-name">Full Name</label>
                <input id="pd-name" name="name" value={form.name} onChange={handleChange} maxLength={50} pattern=".*\S.*" title="Enter your name" autoComplete="name" required />
              </div>

              <div className="pd-field">
                <label htmlFor="pd-phone">Phone Number</label>
                <input id="pd-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} maxLength={20} pattern="\+?[0-9 ]{10,19}" title="Enter a valid phone number" autoComplete="tel" required />
              </div>

              <div className="pd-field">
                <label htmlFor="pd-from">Pickup Location</label>
                <select id="pd-from" name="from" value={form.from} onChange={handleChange} required>
                  <option value="">Select pickup</option>
                  {places.map((place) => (
                    <option key={place}>{place}</option>
                  ))}
                </select>
              </div>

              <div className="pd-field">
                <label htmlFor="pd-to">Drop Location</label>
                <select id="pd-to" name="to" value={form.to} onChange={handleChange} required>
                  <option value="">Select drop</option>
                  {places.map((place) => (
                    <option key={place}>{place}</option>
                  ))}
                </select>
              </div>

              <div className="pd-field">
                <label htmlFor="pd-date">Date</label>
                <input id="pd-date" name="date" type="date" min={today} value={form.date} onChange={handleChange} required />
              </div>

              <div className="pd-field">
                <label htmlFor="pd-time">Time</label>
                <input id="pd-time" name="time" type="time" value={form.time} onChange={handleChange} required />
              </div>

              <div className="pd-field">
                <label htmlFor="pd-guests">Guests</label>
                <input id="pd-guests" name="guests" type="number" min="1" max="50" value={form.guests} onChange={handleChange} required />
              </div>

              <div className="pd-field">
                <label htmlFor="pd-vehicle">Vehicle</label>
                <select id="pd-vehicle" name="vehicle" value={form.vehicle} onChange={handleChange}>
                  <option value="">Any vehicle</option>
                  {vehicles.map((vehicle) => (
                    <option key={vehicle.name}>{vehicle.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pd-field">
              <label htmlFor="pd-notes">Notes (optional)</label>
              <textarea id="pd-notes" name="notes" rows="4" maxLength={500} placeholder="Train or flight number, luggage, exact address..." value={form.notes} onChange={handleChange} />
            </div>

            {error && <p className="pd-error" role="alert">{error}</p>}

            <button type="submit" className="pd-btn">
              <MessageCircle size={18} /> Send on WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pd-cta">
        <div className="pd-container">
          <h2>Need Help With Your Ride?</h2>
          <p>Call us and we will help you plan your transfer.</p>
          <a href={`tel:${site.phone1.replace(/\s/g, "")}`} className="pd-btn">
            Call {site.phone1}
          </a>
        </div>
      </section>

    </div>
  );
}

export default PickupDrop;
