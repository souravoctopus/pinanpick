import { packages } from '../data'

export default function Package() {
  return (
    <section id="package" className="section pkg-section">
      <div className="features-head">
        <span className="eyebrow">Our Packages</span>
        <h2 className="title">Choose Your Package</h2>
        <div className="title-bar" />
        <p className="subtitle">Stay, meals and sightseeing planned for you. Pick the trip that suits you best.</p>
      </div>

      <div className="pkg-grid">
        {packages.map((p, i) => (
          <a
            key={p.slug}
            href={`/package/${p.slug}`}
            className="pkg-card"
            style={{ '--i': i }}
            title={p.name}
            aria-label={p.name}
          >
            <img src={p.image} alt={p.name} className="pkg-img" loading="lazy" />
            <h3 className="pkg-name">{p.name}</h3>
          </a>
        ))}
      </div>
    </section>
  )
}
