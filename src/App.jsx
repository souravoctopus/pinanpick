import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Package from './components/Package'
import Pricing from './components/Pricing'
import Tours from './components/Tours'
import Booking from './components/Booking'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Couple from './components/package/Couple'
import CoupleTrip from './components/package/CoupleTrip'
import Checkout from './components/Checkout'

// Pages by URL path (anything else shows the home page)
const pages = {
  '/package/couple': Couple,
  '/checkout': Checkout,
}

// Pages with a part of the URL that changes, e.g. /package/couple/lava-lolegaon
const patterns = [{ match: /^\/package\/couple\/([^/]+)$/, page: CoupleTrip }]

function findPage(path) {
  if (pages[path]) return { Page: pages[path], slug: null }
  for (const p of patterns) {
    const m = path.match(p.match)
    if (m) return { Page: p.page, slug: decodeURIComponent(m[1]) }
  }
  return { Page: Home, slug: null }
}

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Features />
      <Package />
      <Pricing />
      <Tours />
      <Booking />
      <Contact />
    </>
  )
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const { Page, slug } = findPage(path)

  return (
    <>
      <Navbar />
      <Page slug={slug} />
      <Footer />
    </>
  )
}
