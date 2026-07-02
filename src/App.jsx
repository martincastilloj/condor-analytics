import Navbar from './components/Navbar'
import Home from './pages/Home'

/**
 * App — raíz de la aplicación.
 * Navbar fijo (chrome global) + la página Home con las secciones.
 *
 * Nota: las animaciones de entrada usan IntersectionObserver (ver
 * src/hooks/useRevealOnScroll.js), así que no hay posiciones de scroll
 * cacheadas que refrescar cuando el layout cambia tarde.
 */
export default function App() {
  return (
    <>
      <Navbar />
      <Home />
    </>
  )
}
