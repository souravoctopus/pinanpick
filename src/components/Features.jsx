import { features } from '../data'

// Simple line icons (stroke uses currentColor), matched by feature title.
const icons = {
  'Comfortable Stay': (
    <>
      <path d="M3 18V8" />
      <path d="M21 18v-5a3 3 0 0 0-3-3h-8v5" />
      <path d="M3 15h18" />
      <circle cx="6.5" cy="11.5" r="1.5" />
    </>
  ),
  '4-Time Meals': (
    <>
      <path d="M4 3v7a3 3 0 0 0 3 3v8" />
      <path d="M10 3v7a3 3 0 0 1-3 3" />
      <path d="M7 3v6" />
      <path d="M17 21V3c-2 1.5-3 4-3 7s1 4 3 4" />
    </>
  ),
  'Mountain View': (
    <>
      <path d="M2 20l7-12 4 7 3-4 6 9z" />
      <path d="M7.5 10.5l1.5 1.5 1.5-1.5" />
      <circle cx="18" cy="5" r="2" />
    </>
  ),
  Bonfire: (
    <>
      <path d="M12 3c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-2-1-4 0-7z" />
      <path d="M4 21l16-4" />
      <path d="M20 21L4 17" />
    </>
  ),
  BBQ: (
    <>
      <path d="M4 10h16a8 8 0 0 1-16 0z" />
      <path d="M8 17l-2 4" />
      <path d="M16 17l2 4" />
      <path d="M9 3c-1 1.5 1 2.5 0 4" />
      <path d="M13 3c-1 1.5 1 2.5 0 4" />
    </>
  ),
  'Tour Support': (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5z" />
    </>
  ),
}

function FeatureIcon({ title, fallback }) {
  const paths = icons[title]
  if (!paths) return <span aria-hidden="true">{fallback}</span>
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths}
    </svg>
  )
}

export default function Features() {
  return (
    <section id="features" className="section features-section">
      <div className="features-head">
        <span className="eyebrow">Included in your stay</span>
        <h2 className="title">What You Get</h2>
        <div className="title-bar" />
        <p className="subtitle">Everything you need for a relaxing hill holiday</p>
      </div>

      <div className="feature-grid">
        {features.map((item, index) => (
          <article className="feature-card" key={item.title} style={{ '--i': index }}>
            <div className="feature-top">
              <div className="feature-icon">
                <FeatureIcon title={item.title} fallback={item.icon} />
              </div>
              <span className="feature-num">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
