export default function Pricing() {
  return (
    <section id="pricing" className="section section-dark">
      <div className="pricing">
        <div className="price-box">
          <p className="badge">Grand Opening • 31st December 2026</p>
          {/* 
          <h2>
            <span className="bengali">মাত্র</span> ₹1,499
          </h2>
          <p className="per">Per Person / Per Day</p>
          */}
          <ul>
            <li>✔ Comfortable Stay</li>
            <li>✔ 4-Time Meals</li>
            <li>✔ Mountain View</li>
            <li>✔ Bonfire</li>
            <li>✔ BBQ</li>
          </ul>
          <p className="offer">🎁 Book 3 Days | Get 1 Day FREE*</p>
          <a href="#booking" className="btn">Book Now</a>
          <p className="tnc">*T&amp;C Apply</p>
        </div>

        <img src="/images/poster.jpg" alt="Explore Kalimpong poster" className="poster" />
      </div>
    </section>
  )
}
