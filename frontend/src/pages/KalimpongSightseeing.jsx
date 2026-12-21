
import React from "react";
import "./KalimpongSightseeing.css";
import { MapPin, Clock, ArrowRight } from "lucide-react";

const sightseeingPlaces = [
  {
    id: 1,
    name: "Deolo Hill",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    description:
      "Enjoy beautiful mountain views, green landscapes and the peaceful atmosphere of Kalimpong.",
    duration: "1–2 Hours",
  },
  {
    id: 2,
    name: "Durpin Monastery",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada",
    description:
      "Visit this peaceful monastery and experience Buddhist culture and spiritual surroundings.",
    duration: "45 Minutes",
  },
  {
    id: 3,
    name: "Cactus Nursery",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    description:
      "Explore a beautiful collection of rare cactus plants and exotic varieties.",
    duration: "30–45 Minutes",
  },
  {
    id: 4,
    name: "Morgan House",
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8",
    description:
      "Discover a historic colonial-era property surrounded by beautiful natural scenery.",
    duration: "30 Minutes",
  },
  {
    id: 5,
    name: "Dr. Graham's Homes",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739",
    description:
      "Explore the historic educational institution known for its heritage and architecture.",
    duration: "30–45 Minutes",
  },
  {
    id: 6,
    name: "Mangal Dham",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23",
    description:
      "Visit this beautiful temple complex known for its peaceful environment and architecture.",
    duration: "30 Minutes",
  },
];

const KalimpongSightseeing = () => {
  return (
    <div className="kalimpong-page">

      {/* Hero Section */}
      <section className="kalimpong-hero">
        <div className="kalimpong-overlay">
          <span>EXPLORE NORTH BENGAL</span>
          <h1>Kalimpong Sightseeing</h1>
          <p>
            Discover beautiful hills, monasteries, gardens
            and unforgettable mountain views.
          </p>
          <a href="#places" className="kalimpong-btn">
            Explore Places <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="kalimpong-intro">
        <span className="section-subtitle">WELCOME TO KALIMPONG</span>
        <h2>Explore the Beauty of Kalimpong</h2>
        <p>
          Kalimpong is a beautiful hill destination in West Bengal,
          famous for its scenic viewpoints, monasteries, flower
          nurseries, colonial heritage and peaceful atmosphere.
          Discover the best attractions with Pinenpick.
        </p>
      </section>

      {/* Sightseeing Cards */}
      <section className="kalimpong-places" id="places">
        <div className="kalimpong-heading">
          <span className="section-subtitle">TOP ATTRACTIONS</span>
          <h2>Popular Places to Visit</h2>
          <p>Explore the most beautiful attractions in Kalimpong.</p>
        </div>

        <div className="kalimpong-grid">
          {sightseeingPlaces.map((place) => (
            <div className="kalimpong-card" key={place.id}>
              <div className="kalimpong-image">
                <img src={place.image} alt={place.name} />
                <span className="place-number">
                  0{place.id}
                </span>
              </div>

              <div className="kalimpong-card-content">
                <h3>{place.name}</h3>
                <p>{place.description}</p>

                <div className="place-info">
                  <span>
                    <Clock size={16} />
                    {place.duration}
                  </span>
                  <span>
                    <MapPin size={16} />
                    Kalimpong
                  </span>
                </div>

                <a href="#contact" className="place-link">
                  Explore More <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="kalimpong-cta" id="contact">
        <h2>Plan Your Kalimpong Trip</h2>
        <p>
          Experience the natural beauty and cultural heritage
          of Kalimpong with Pinenpick.
        </p>
        <a href="/#contact" className="kalimpong-btn">
          Contact Us <ArrowRight size={18} />
        </a>
      </section>

    </div>
  );
};

export default KalimpongSightseeing;
