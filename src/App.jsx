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

// Pages by URL path (anything else shows the home page)
const pages = {
  '/checkout': Checkout,
}

// Pages with parts of the URL that change, e.g. /package/couple/lava-lolegaon
// The matched parts are passed to the page as pkg and slug.
const patterns = [
  { match: /^\/package\/([^/]+)$/, page: PackageList },
  { match: /^\/package\/([^/]+)\/([^/]+)$/, page: PackageTrip },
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

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const { Page, props } = findPage(path)

  return (
    <>
      {/* package pages get their own navbar */}
      {path.startsWith('/package/') || path === '/checkout' ? (
        <PackageNavbar pkg={props.pkg ?? new URLSearchParams(window.location.search).get('pkg')} />
      ) : (
        <Navbar />
      )}
      <Page {...props} />
      <Footer />
    </>
  )
}
