import { useEffect } from 'react'
import Navbar, { PackageNavbar } from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Package from './components/Package'
import Pricing from './components/Pricing'
import Tours from './components/Tours'
import Booking from './components/Booking'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PackageList from './components/package/PackageList'
import PackageTrip from './components/package/PackageTrip'
import Checkout from './components/Checkout'
import Orders from './components/Orders'
import KalimpongSightseeing from './pages/KalimpongSightseeing'
import LavaLolegaon from './pages/LavaLolegaon'
import DarjeelingSikkim from './pages/DarjeelingSikkim'
import PickupDrop from './pages/PickupDrop'

// Pages by URL path (anything else shows the home page)
const pages = {
  '/checkout': Checkout,
  '/orders': Orders,
}

// Pages with parts of the URL that change, e.g. /package/couple/lava-lolegaon
// The matched parts are passed to the page as pkg and slug.
const patterns = [
  { match: /^\/package\/([^/]+)$/, page: PackageList },
  { match: /^\/package\/([^/]+)\/([^/]+)$/, page: PackageTrip },
  // Tour pages (linked from the tour cards with `page` in data.js)
  { match: /^\/tours\/kalimpong-sightseeing$/, page: KalimpongSightseeing },
  { match: /^\/tours\/lava-lolegaon$/, page: LavaLolegaon },
  { match: /^\/tours\/darjeeling-sikkim$/, page: DarjeelingSikkim },
  { match: /^\/tours\/pickup-drop$/, page: PickupDrop },
]

function findPage(path) {
  if (pages[path]) return { Page: pages[path], props: {} }
  for (const p of patterns) {
    const m = path.match(p.match)
    if (m) {
      const [pkg, slug] = m.slice(1).map(decodeURIComponent)
      return { Page: p.page, props: { pkg, slug } }
    }
  }
  return { Page: Home, props: {} }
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

// Coming from another page (e.g. /checkout -> /#package), the section did not
// exist yet when the browser looked for it, so scroll to it once it is drawn,
// and again after images load and push it down.
function useScrollToHash() {
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (id) document.getElementById(id)?.scrollIntoView()
    }
    go()
    window.addEventListener('load', go)
    return () => window.removeEventListener('load', go)
  }, [])
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const { Page, props } = findPage(path)
  useScrollToHash()

  return (
    <>
      {/* package, checkout and orders pages get their own navbar */}
      {path.startsWith('/package/') || pages[path] ? (
        <PackageNavbar pkg={props.pkg ?? new URLSearchParams(window.location.search).get('pkg')} />
      ) : (
        <Navbar />
      )}
      <Page {...props} />
      <Footer />
    </>
  )
}
