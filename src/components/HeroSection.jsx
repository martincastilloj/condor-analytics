import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Ciudades clave de inteligencia geopolítica.
 * Cada una se pinta como punto rojo + halo pulsante sobre el globo.
 */
const KEY_CITIES = [
  { name: 'WASHINGTON', lat: 38.9072, lng: -77.0369 },
  { name: 'BEIJING', lat: 39.9042, lng: 116.4074 },
  { name: 'MOSCÚ', lat: 55.7558, lng: 37.6173 },
  { name: 'BRUSELAS', lat: 50.8503, lng: 4.3517 },
  { name: 'RIAD', lat: 24.7136, lng: 46.6753 },
]

// Color de identidad Condor (lo usamos también desde JS para WebGL).
const CONDOR_RED = '#C8102E'

/**
 * Construye los arcos que conectan cada capital con la siguiente
 * formando un anillo: da la sensación de "red de inteligencia global".
 */
const NETWORK_ARCS = KEY_CITIES.map((city, i) => {
  const next = KEY_CITIES[(i + 1) % KEY_CITIES.length]
  return {
    startLat: city.lat,
    startLng: city.lng,
    endLat: next.lat,
    endLng: next.lng,
  }
})

export default function HeroSection() {
  const globeContainerRef = useRef(null) // div donde Globe.gl monta su canvas
  const globeInstanceRef = useRef(null) // instancia de Globe.gl (para limpiar)
  const heroRef = useRef(null) // raíz de la sección (scope de GSAP)

  // ─────────────────────────────────────────────
  // 1) Inicialización del globo 3D (Globe.gl + Three.js)
  // ─────────────────────────────────────────────
  useEffect(() => {
    const container = globeContainerRef.current
    if (!container) return

    // Guard para el import async: evita inicializar sobre un componente ya
    // desmontado (doble montaje de StrictMode / navegación rápida).
    let cancelled = false
    let globe = null
    let observer = null

    // Import dinámico: globe.gl arrastra Three.js (~2MB). Al importarlo aquí,
    // Vite lo separa en un chunk asíncrono — el shell del sitio carga primero
    // y el globo aparece en cuanto llega su chunk.
    import('globe.gl').then(({ default: Globe }) => {
      if (cancelled) return

      // Creamos la instancia montada en el contenedor.
      globe = new Globe(container)
        // Fondo transparente: dejamos ver el gradiente CSS de la sección.
        .backgroundColor('rgba(0,0,0,0)')
        // Texturas open-source de three-globe (sin API keys).
        .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-dark.jpg')
        .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
        // Atmósfera roja: glow de identidad Condor alrededor del planeta.
        .showAtmosphere(true)
        .atmosphereColor(CONDOR_RED)
        .atmosphereAltitude(0.18)
        // ── Puntos rojos en las ciudades clave ──
        .pointsData(KEY_CITIES)
        .pointLat('lat')
        .pointLng('lng')
        .pointColor(() => CONDOR_RED)
        .pointAltitude(0.015)
        .pointRadius(0.55)
        .pointLabel('name')
        // ── Halos pulsantes sobre cada ciudad (anillos que se expanden) ──
        .ringsData(KEY_CITIES)
        .ringColor(() => (t) => `rgba(200,16,46,${1 - t})`)
        .ringMaxRadius(4)
        .ringPropagationSpeed(1.6)
        .ringRepeatPeriod(1400)
        // ── Arcos: red de inteligencia entre capitales ──
        .arcsData(NETWORK_ARCS)
        .arcColor(() => [`rgba(200,16,46,0.1)`, `rgba(200,16,46,0.9)`])
        .arcStroke(0.4)
        .arcDashLength(0.5)
        .arcDashGap(1)
        .arcDashAnimateTime(2500)
        .arcsTransitionDuration(0)

      globeInstanceRef.current = globe

      // Rotación automática lenta y constante sobre el eje Y.
      const controls = globe.controls()
      controls.autoRotate = true
      controls.autoRotateSpeed = 0.4 // grados/frame aprox: giro pausado
      controls.enableZoom = false // composición fija; el usuario igual puede arrastrar

      // Punto de vista inicial (ligeramente desde arriba, planeta a la derecha).
      globe.pointOfView({ lat: 20, lng: 20, altitude: 2.4 }, 0)

      // ── Dimensionado responsivo: el canvas sigue al contenedor ──
      const resize = () => {
        globe.width(container.clientWidth)
        globe.height(container.clientHeight)
      }
      resize()
      observer = new ResizeObserver(resize)
      observer.observe(container)
    })

    // Limpieza (importante por el doble montaje de React StrictMode en dev).
    return () => {
      cancelled = true
      observer?.disconnect()
      globe?._destructor?.() // libera escena/WebGL si la versión lo soporta
      container.replaceChildren() // por si quedó el canvas
      globeInstanceRef.current = null
    }
  }, [])

  // ─────────────────────────────────────────────
  // 2) Entrada dramática del texto con GSAP
  //    useLayoutEffect evita el "flash" antes de animar.
  // ─────────────────────────────────────────────
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Kicker mono (línea técnica superior)
      tl.from('[data-hero="kicker"]', {
        opacity: 0,
        y: -20,
        duration: 1,
      })
        // Título: fade + scale entrando desde arriba, 1.5s
        .from(
          '[data-hero="title"]',
          {
            opacity: 0,
            y: -80,
            scale: 0.85,
            duration: 1.5,
          },
          0, // arranca en t=0
        )
        // Subtítulo: entra con delay 0.8s respecto al inicio
        .from(
          '[data-hero="subtitle"]',
          {
            opacity: 0,
            y: 20,
            duration: 1.2,
          },
          0.8,
        )
    }, heroRef)

    return () => ctx.revert() // limpia animaciones y estados al desmontar
  }, [])

  return (
    <section
      ref={heroRef}
      id="inicio"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-b from-condor-black to-condor-navy"
    >
      {/* Glow rojo radial sutil detrás del globo */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 60% at 50% 55%, rgba(200,16,46,0.10) 0%, transparent 70%)',
        }}
      />

      {/* Contenedor del globo 3D: ocupa toda la sección, detrás del texto */}
      <div ref={globeContainerRef} className="absolute inset-0 z-10" />

      {/* Línea de escaneo animada (estética de targeting/intel) */}
      <div className="animate-scan pointer-events-none absolute left-0 right-0 z-20 h-px bg-gradient-to-r from-transparent via-condor-red/60 to-transparent" />

      {/* Texto del hero — pointer-events-none para no bloquear el arrastre del globo */}
      <div className="pointer-events-none relative z-30 flex flex-col items-center px-6 text-center">
        <span
          data-hero="kicker"
          className="mb-6 font-mono text-[0.7rem] uppercase tracking-[0.35em] text-condor-red"
        >
          // Red de Inteligencia Global
        </span>

        <h1
          data-hero="title"
          className="font-display leading-none tracking-[0.04em] text-condor-text"
          // 96px según brief, con clamp para no romper en móvil
          style={{ fontSize: 'clamp(3.5rem, 12vw, 96px)' }}
        >
          CONDOR <span className="text-condor-red">ANALYTICS</span>
        </h1>

        <p
          data-hero="subtitle"
          className="mt-6 font-mono text-sm uppercase tracking-[0.3em] text-condor-text/70 sm:text-base"
        >
          Real-time Geopolitical Intelligence
        </p>
      </div>
    </section>
  )
}
