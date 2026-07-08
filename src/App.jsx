import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Features from './components/Features'
import Pricing from './components/Pricing'
import Setup from './components/Setup'
import FAQ from './components/FAQ'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function App() {
  return (
    <>
      <div className="bg-glow"></div>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Pricing />
      <Setup />
      <FAQ />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
