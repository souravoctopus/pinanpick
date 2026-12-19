import { useEffect, useState } from 'react'
import { site } from '../data'

// Background slideshow images (in public/images)
const slides = ['/images/slide1.png', '/images/slide2.png', '/images/slide3.jpg']

export default function Hero() {
  // index of the slide currently showing
  const [current, setCurrent] = useState(0)

  // move to the next slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((i) => (i + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [current])

  return (
    <section id="home" className="hero">
      <div className="hero-slides" aria-hidden="true">
        {slides.map((src, index) => (
          <div
            key={src}
            className={index === current ? 'hero-slide active' : 'hero-slide'}
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
      </div>

      <div className="hero-content">
        <p className="hero-script">Explore</p>
        <h1>KALIMPONG</h1>
        <h2>{site.homestay}</h2>
        <p className="hero-features">
          Comfortable Stay | 4-Time Meals | Mountain View | Bonfire | BBQ
        </p>
        {/*
        <p className="hero-price">
          <span className="bengali">মাত্র</span> ₹1,499 <small>Per Person / Per Day</small>
        </p>
        */}

        <div className="hero-buttons">
          <a href="#booking" className="btn">Book Your Stay</a>
          <a href={`tel:${site.phone1}`} className="btn btn-outline">📞 Call Now</a>
        </div>
      </div>

      <div className="hero-dots">
        {slides.map((src, index) => (
          <button
            key={src}
            className={index === current ? 'hero-dot active' : 'hero-dot'}
            onClick={() => setCurrent(index)}
            aria-label={`Show slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
