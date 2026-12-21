
import React from "react";
import "./DarjeelingSikkim.css";

const sightseeing = [
  {
    name: "Tiger Hill",
    description:
      "Experience a spectacular sunrise over the Kanchenjunga mountain range.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700",
  },
  {
    name: "Batasia Loop",
    description:
      "Enjoy beautiful mountain views and the famous toy train railway loop.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700",
  },
  {
    name: "Tsomgo Lake",
    description:
      "Discover the beautiful high-altitude glacial lake surrounded by mountains.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=700",
  },
  {
    name: "Baba Mandir",
    description:
      "Visit the famous Baba Harbhajan Singh Temple in the mountains of Sikkim.",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=700",
  },
  {
    name: "MG Marg",
    description:
      "Explore Gangtok's popular pedestrian street, cafes and shopping destinations.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700",
  },
  {
    name: "Darjeeling Tea Gardens",
    description:
      "Explore beautiful tea estates and experience the charm of Darjeeling tea.",
    image:
      "https://images.unsplash.com/photo-1563911892437-1feda0179e1b?w=700",
  },
];

const itinerary = [
  {
    day: "Day 01",
    title: "Arrival at Darjeeling",
    details:
      "Arrive at NJP Railway Station or Bagdogra Airport. Transfer to Darjeeling, check in to the hotel and enjoy the evening at leisure.",
  },
  {
    day: "Day 02",
    title: "Darjeeling Local Sightseeing",
    details:
      "Early morning visit to Tiger Hill for sunrise, followed by Batasia Loop, Ghoom Monastery and other popular attractions.",
  },
  {
    day: "Day 03",
    title: "Darjeeling to Gangtok",
    details:
      "After breakfast, transfer to Gangtok. Enjoy the scenic mountain journey and check in to your hotel.",
  },
  {
    day: "Day 04",
    title: "Tsomgo Lake & Baba Mandir",
    details:
      "Explore Tsomgo Lake and Baba Mandir, subject to weather and permit availability.",
  },
  {
    day: "Day 05",
    title: "Gangtok Local Sightseeing",
    details:
      "Visit popular attractions in Gangtok and enjoy shopping and leisure time at MG Marg.",
  },
  {
    day: "Day 06",
    title: "Departure",
    details:
      "After breakfast, check out from the hotel and transfer to NJP Railway Station or Bagdogra Airport.",
  },
];

function DarjeelingSikkim() {
  return (
    <div className="ds-page">

      {/* Hero Section */}
      <section className="ds-hero">
        <div className="ds-hero-content">
          <span className="ds-tag">EXPLORE THE EASTERN HIMALAYAS</span>

          <h1>Darjeeling & Sikkim</h1>

          <p>
            Experience breathtaking Himalayan views, peaceful monasteries,
            beautiful lakes and unforgettable mountain journeys.
          </p>

          <div className="ds-hero-info">
            <span>5 Nights / 6 Days</span>
            <span>West Bengal & Sikkim</span>
            <span>Hill Station Tour</span>
          </div>

          <a href="#ds-package" className="ds-btn">
            Explore Package
          </a>
        </div>
      </section>

      {/* Overview */}
      <section className="ds-section">
        <div className="ds-container ds-about">
          <div>
            <span className="ds-subtitle">DISCOVER THE HIMALAYAS</span>

            <h2>Welcome to Darjeeling & Sikkim</h2>

            <p>
              Darjeeling and Sikkim offer some of the most beautiful
              mountain experiences in Eastern India. From the stunning
              sunrise at Tiger Hill to the peaceful beauty of Tsomgo Lake,
              every destination offers something special.
            </p>

            <p>
              Enjoy scenic drives, colourful monasteries, lush tea gardens,
              local culture and the breathtaking beauty of the Himalayas.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
            alt="Beautiful Himalayan mountain scenery"
          />
        </div>
      </section>

      {/* Tour Highlights */}
      <section className="ds-highlights">
        <div className="ds-container">
          <span className="ds-subtitle">EXPERIENCE MORE</span>
          <h2>Tour Highlights</h2>

          <div className="ds-highlight-grid">
            <div className="ds-highlight-card">
              <span>🏔️</span>
              <h3>Himalayan Views</h3>
              <p>Enjoy magnificent views of the mountains.</p>
            </div>

            <div className="ds-highlight-card">
              <span>🌅</span>
              <h3>Sunrise at Tiger Hill</h3>
              <p>Witness the magical Himalayan sunrise.</p>
            </div>

            <div className="ds-highlight-card">
              <span>🏞️</span>
              <h3>Tsomgo Lake</h3>
              <p>Explore the beautiful high-altitude lake.</p>
            </div>

            <div className="ds-highlight-card">
              <span>🛕</span>
              <h3>Monasteries</h3>
              <p>Discover peaceful Buddhist monasteries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sightseeing */}
      <section className="ds-section">
        <div className="ds-container">
          <div className="ds-heading">
            <span className="ds-subtitle">EXPLORE DESTINATIONS</span>
            <h2>Popular Sightseeing Places</h2>
          </div>

          <div className="ds-place-grid">
            {sightseeing.map((place, index) => (
              <div className="ds-place-card" key={index}>
                <img src={place.image} alt={place.name} />

                <div className="ds-place-content">
                  <h3>{place.name}</h3>
                  <p>{place.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section className="ds-itinerary">
        <div className="ds-container">
          <div className="ds-heading">
            <span className="ds-subtitle">YOUR TRAVEL PLAN</span>
            <h2>Tour Itinerary</h2>
          </div>

          <div className="ds-timeline">
            {itinerary.map((item, index) => (
              <div className="ds-day" key={index}>
                <div className="ds-day-number">{item.day}</div>

                <div className="ds-day-content">
                  <h3>{item.title}</h3>
                  <p>{item.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package Details */}
      <section className="ds-section" id="ds-package">
        <div className="ds-container">
          <div className="ds-heading">
            <span className="ds-subtitle">PLAN YOUR HOLIDAY</span>
            <h2>Package Details</h2>
          </div>

          <div className="ds-package-grid">
            <div className="ds-package-box">
              <h3>Inclusions</h3>
              <ul>
                <li>5 Nights Hotel Accommodation</li>
                <li>Daily Breakfast</li>
                <li>Sightseeing as per itinerary</li>
                <li>Transfers as per package</li>
                <li>Pickup and drop as per itinerary</li>
              </ul>
            </div>

            <div className="ds-package-box">
              <h3>Exclusions</h3>
              <ul>
                <li>Flight and Train Tickets</li>
                <li>Lunch and Dinner</li>
                <li>Personal Expenses</li>
                <li>Entry Fees and Activity Charges</li>
                <li>Additional sightseeing not mentioned</li>
              </ul>
            </div>
          </div>

          {/* Booking */}
          <div className="ds-booking">
            <div>
              <h2>Ready to Explore Darjeeling & Sikkim?</h2>
              <p>
                Plan your next Himalayan holiday with us.
              </p>
            </div>

            <a href="/#contact" className="ds-btn">
              Book Your Tour
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

export default DarjeelingSikkim;
