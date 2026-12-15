export default function Pricing() {
  return (
    <section id="pricing" className="section section-dark">
      <div className="pricing">
        <div className="price-box">
          <p className="badge">
            <span className="badge-dot" /> Grand Opening • 31st December 2026
          </p>
          <h3 className="price-title">Your Mountain Escape</h3>
          <p className="price-sub">Everything you need for a perfect stay in the hills</p>
          {/*
          <h2>
            <span className="bengali">মাত্র</span> ₹1,499
          </h2>
          <p className="per">Per Person / Per Day</p>
          */}
          <ul className="price-features">
            <li><span className="pf-icon">🏡</span>Comfortable Stay</li>
            <li><span className="pf-icon">🍽️</span>4-Time Meals</li>
            <li><span className="pf-icon">🏔️</span>Mountain View</li>
            <li><span className="pf-icon">🔥</span>Bonfire</li>
            <li className="pf-wide"><span className="pf-icon">🍢</span>BBQ Night</li>
          </ul>
          <div className="offer">
            <span className="offer-icon">🎁</span>
            <div>
              <strong>Book 3 Days, Get 1 Day FREE*</strong>
              <small>Limited-time opening offer</small>
            </div>
          </div>
          <a href="#booking" className="btn price-btn">Book Now →</a>
          <p className="tnc">*T&amp;C Apply</p>
        </div>

        <div className="poster-wrap">
          <p className="badge">
            <span className="badge-dot" /> Grand Opening • 31st December 2026
          </p>
          <img src="/images/poster.jpg" alt="Explore Kalimpong poster" className="poster" />
          <a href="#booking" className="btn price-btn">Book Now →</a>
        </div>
      </div>
    </section>
  )
}
