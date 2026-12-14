import { site } from '../data'

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="about-wrap">
        <div className="about-image">
          <img src="/images/slide3.jpg" alt={`View from ${site.homestay}`} />
        </div>

        <div className="about-text">
          <span className="eyebrow">About Us</span>
          <h2>
            Welcome to {site.brand}
          </h2>
          <p>
            {site.brand} brings you to <strong>{site.homestay}</strong> in {site.location}: a
            peaceful hill homestay with mountain views, home-cooked meals and warm hospitality.
          </p>
          <p>
            Our travel desk in Kolkata ({site.office}) helps you plan everything, from your stay
            to sightseeing tours and car booking, so you can simply relax and enjoy the hills.
          </p>

          <ul className="about-points">
            <li>Cosy rooms with mountain views</li>
            <li>4-time home-cooked meals</li>
            <li>Bonfire and BBQ evenings</li>
            <li>Sightseeing and car booking support</li>
          </ul>

          <a href="#booking" className="btn">Book Your Stay</a>
        </div>
      </div>
    </section>
  )
}
