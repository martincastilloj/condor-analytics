import HeroSection from '../components/HeroSection'
import RegionalAnalysis from '../components/RegionalAnalysis'
import Services from '../components/Services'
import Metrics from '../components/Metrics'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

/**
 * Home — página principal. Secciones del sitio en orden de scroll:
 * Hero (global) → Análisis Regional (zoom) → Servicios → Métricas → Contacto → Footer.
 */
export default function Home() {
  return (
    <main>
      <HeroSection />
      <RegionalAnalysis />
      <Services />
      <Metrics />
      <Contact />
      <Footer />
    </main>
  )
}
