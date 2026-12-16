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

// Pages by URL path (anything else shows the home page)
const pages = {
  '/package/couple': Couple,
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
  const Page = pages[path] || Home

  return (
    <>
      <Navbar />
      <Page />
      <Footer />
    </>
  )
}
