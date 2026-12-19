import { tours, site } from '../data'

export default function Tours() {
  return (
    <section id="tours" className="section tours-section" style={{ background: '#c7d1d7' }}>
      <div className="features-head">
        <span className="eyebrow">Our Travel Desk</span>
        <h2 className="title">Tour &amp; Travels</h2>
        <div className="title-bar" />
        <p className="subtitle">Travel More… Explore More…</p>
      </div>

      <div className="tour-grid">
        {tours.map((tour, index) => {
          const message = `Hi ${site.brand}, I want to know more about the "${tour.name}" tour.`
          const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

          return (
            <article className="tour-card" key={tour.name} style={{ '--i': index }}>
              <div className={`tour-banner tour-${tour.theme}`}>
                {/* encodeURI handles the spaces and & in the file names */}
                <img className="tour-img" src={encodeURI(tour.image)} alt={tour.name} loading="lazy" />
                <span className="tour-tag">{tour.tag}</span>
              </div>

              <div className="tour-body">
                <h3>{tour.name}</h3>
                <p>{tour.text}</p>

                <ul className="tour-places">
                  {tour.places.map((place) => (
                    <li key={place}>📍 {place}</li>
                  ))}
                </ul>

                <a className="tour-link" href={url} target="_blank" rel="noreferrer">
                  Plan this trip <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
