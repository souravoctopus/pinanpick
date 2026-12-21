
import React from "react";
import "./LavaLolegaon.css";

const sightseeing = [
  {
    name: "Lava Monastery",
    description:
      "Visit the beautiful Buddhist monastery surrounded by peaceful mountain scenery.",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=700",
  },
  {
    name: "Lolegaon Canopy Walk",
    description:
      "Enjoy an exciting walk through the beautiful forest canopy.",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=700",
  },
  {
    name: "Neora Valley",
    description:
      "Explore lush green forests, rich biodiversity and breathtaking natural beauty.",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=700",
  },
  {
    name: "Jhandi Dara Viewpoint",
    description:
      "Experience stunning mountain views and beautiful sunrise scenery.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700",
  },
];

const itinerary = [
  {
    day: "Day 01",
    title: "Arrival at Lava",
    details:
      "Arrive at Lava, check in to your hotel and enjoy the peaceful surroundings. Evening at leisure.",
  },
  {
    day: "Day 02",
    title: "Lava Local Sightseeing",
    details:
      "Visit Lava Monastery, Neora Valley viewpoints and nearby attractions. Enjoy the beautiful mountain atmosphere.",
  },
  {
    day: "Day 03",
    title: "Lava to Lolegaon",
    details:
      "Transfer to Lolegaon. Explore the Canopy Walk, Jhandi Dara and beautiful forest surroundings.",
  },
  {
    day: "Day 04",
    title: "Departure",
    details:
      "After breakfast, check out from the hotel and proceed towards your departure destination.",
  },
];

function LavaLolegaon() {
  return (
    <div className="lava-page">

      {/* Hero Section */}
      <section className="lava-hero">
        <div className="lava-hero-overlay">
          <span className="lava-tag">EXPLORE NORTH BENGAL</span>

          <h1>Lava & Lolegaon</h1>

          <p>
            Discover peaceful mountain villages, beautiful forests
            and breathtaking Himalayan landscapes.
          </p>

          <div className="lava-hero-info">
            <span>4 Days / 3 Nights</span>
            <span>West Bengal, India</span>
            <span>Nature & Adventure</span>
          </div>

          <a href="#lava-package" className="lava-btn">
            Explore Package
          </a>
        </div>
      </section>

      {/* Overview */}
      <section className="lava-section">
        <div className="lava-container lava-about">
          <div>
            <span className="lava-subtitle">WELCOME TO THE HILLS</span>
            <h2>Experience the Beauty of Lava & Lolegaon</h2>
            <p>
              Lava and Lolegaon are two beautiful mountain destinations
              in the Kalimpong district of West Bengal. Surrounded by
              dense forests, misty hills and peaceful villages, these
              destinations are perfect for nature lovers and travellers.
            </p>
            <p>
              From the peaceful atmosphere of Lava Monastery to the
              exciting Canopy Walk at Lolegaon, enjoy an unforgettable
              mountain holiday.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
            alt="Beautiful mountain landscape"
          />
        </div>
      </section>

      {/* Highlights */}
      <section className="lava-highlights">
        <div className="lava-container">
          <span className="lava-subtitle">DISCOVER MORE</span>
          <h2>Tour Highlights</h2>

          <div className="lava-highlight-grid">
            <div className="lava-highlight">
              <span>🏔️</span>
              <h3>Mountain Views</h3>
              <p>Enjoy beautiful Himalayan landscapes.</p>
            </div>

            <div className="lava-highlight">
              <span>🌲</span>
              <h3>Green Forests</h3>
              <p>Explore peaceful forest surroundings.</p>
            </div>

            <div className="lava-highlight">
              <span>🚶</span>
              <h3>Canopy Walk</h3>
              <p>Experience the famous forest walkway.</p>
            </div>

            <div className="lava-highlight">
              <span>📸</span>
              <h3>Nature Photography</h3>
              <p>Capture unforgettable mountain moments.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sightseeing */}
      <section className="lava-section">
        <div className="lava-container">
          <div className="lava-heading">
            <span className="lava-subtitle">PLACES TO EXPLORE</span>
            <h2>Popular Sightseeing Places</h2>
          </div>

          <div className="lava-place-grid">
            {sightseeing.map((place, index) => (
              <div className="lava-place-card" key={index}>
                <img src={place.image} alt={place.name} />
                <div className="lava-place-content">
                  <h3>{place.name}</h3>
                  <p>{place.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section className="lava-itinerary">
        <div className="lava-container">
          <div className="lava-heading">
            <span className="lava-subtitle">YOUR JOURNEY</span>
            <h2>Tour Itinerary</h2>
          </div>

          <div className="lava-timeline">
            {itinerary.map((item, index) => (
              <div className="lava-day" key={index}>
                <div className="lava-day-number">
                  {item.day}
                </div>

                <div className="lava-day-content">
                  <h3>{item.title}</h3>
                  <p>{item.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package Details */}
      <section className="lava-section" id="lava-package">
        <div className="lava-container">
          <div className="lava-heading">
            <span className="lava-subtitle">PLAN YOUR HOLIDAY</span>
            <h2>Package Details</h2>
          </div>

          <div className="lava-package-grid">
            <div className="lava-package-box">
              <h3>Inclusions</h3>
              <ul>
                <li>3 Nights Hotel Accommodation</li>
                <li>Daily Breakfast</li>
                <li>Sightseeing as per itinerary</li>
                <li>Transportation as per package</li>
              </ul>
            </div>

            <div className="lava-package-box">
              <h3>Exclusions</h3>
              <ul>
                <li>Train and Flight Tickets</li>
                <li>Lunch and Dinner</li>
                <li>Personal Expenses</li>
                <li>Entry Fees and Additional Activities</li>
              </ul>
            </div>
          </div>

          <div className="lava-booking">
            <div>
              <h2>Ready for Your Mountain Escape?</h2>
              <p>Contact us today to plan your Lava & Lolegaon trip.</p>
            </div>

            <a href="/#contact" className="lava-btn">
              Book Your Tour
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

export default LavaLolegaon;
