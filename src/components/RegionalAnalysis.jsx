import { useEffect, useMemo, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import useRevealOnScroll from '../hooks/useRevealOnScroll'

/**
 * Focos geopolíticos bajo vigilancia. Datos de muestra (placeholder)
 * pensados para reemplazarse luego por un feed real.
 */
const REGIONS = [
  {
    id: 'indopacific',
    name: 'INDO-PACÍFICO',
    sub: 'Mar de China Meridional',
    lat: 14.5,
    lng: 115,
    zoom: 4,
    threat: 'CRÍTICO',
    stability: 32,
    focus: 'Disputa marítima · Taiwán',
    note: 'Presencia naval sostenida y fricción por rutas comerciales. Riesgo de escalada en aguas disputadas.',
  },
  {
    id: 'easteurope',
    name: 'EUROPA DEL ESTE',
    sub: 'Frontera Ucrania–Rusia',
    lat: 49,
    lng: 32,
    zoom: 5,
    threat: 'CRÍTICO',
    stability: 21,
    focus: 'Conflicto activo',
    note: 'Frente militar dinámico con impacto directo en energía y cadenas de suministro europeas.',
  },
  {
    id: 'middleeast',
    name: 'ORIENTE MEDIO',
    sub: 'Golfo Pérsico',
    lat: 26.5,
    lng: 51,
    zoom: 5,
    threat: 'ALTO',
    stability: 38,
    focus: 'Energía · Estrechos',
    note: 'Control de estrechos estratégicos y volatilidad en el precio del crudo ante tensiones regionales.',
  },
  {
    id: 'sahel',
    name: 'SAHEL',
    sub: 'África Occidental',
    lat: 15,
    lng: 0,
    zoom: 4,
    threat: 'ALTO',
    stability: 29,
    focus: 'Inestabilidad · Recursos',
    note: 'Reconfiguración de alianzas y disputa por recursos minerales en un cinturón políticamente frágil.',
  },
  {
    id: 'arctic',
    name: 'ÁRTICO',
    sub: 'Ruta Marítima del Norte',
    lat: 78,
    lng: 20,
    zoom: 3,
    threat: 'ELEVADO',
    stability: 54,
    focus: 'Rutas · Recursos',
    note: 'Apertura de nuevas rutas y competencia por hidrocarburos a medida que retrocede el hielo.',
  },
]

// Color del nivel de amenaza según la paleta Condor.
const THREAT_COLORS = {
  CRÍTICO: '#C8102E', // rojo
  ALTO: '#D4A574', // oro
  ELEVADO: '#00D9FF', // cian
}

/**
 * Crea un icono Leaflet (divIcon) para un hotspot: punto rojo + halo pulsante.
 * `active` lo resalta en blanco cuando la región está seleccionada.
 */
function makeMarkerIcon(active) {
  return L.divIcon({
    className: '', // sin la caja blanca por defecto de Leaflet
    html: `<div class="condor-marker ${active ? 'is-active' : ''}">
             <span class="condor-marker-ping"></span>
             <span class="condor-marker-dot"></span>
           </div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    popupAnchor: [0, -10],
  })
}

/**
 * Componente puente que accede al mapa Leaflet (useMap) para:
 *  - volar (flyTo) a la región seleccionada
 *  - recalcular el tamaño tras montar (evita tiles desalineados)
 */
function MapController({ region }) {
  const map = useMap()

  // Leaflet a veces monta antes de conocer su tamaño final: lo forzamos.
  useEffect(() => {
    const t = setTimeout(() => map.invalidateSize(), 200)
    return () => clearTimeout(t)
  }, [map])

  useEffect(() => {
    if (region) {
      map.flyTo([region.lat, region.lng], region.zoom, { duration: 1.6 })
    }
  }, [region, map])

  return null
}

export default function RegionalAnalysis() {
  const sectionRef = useRef(null)
  const markerRefs = useRef({}) // id -> instancia de Marker (para abrir popups)
  const [selectedId, setSelectedId] = useState(REGIONS[0].id)

  const selected = useMemo(
    () => REGIONS.find((r) => r.id === selectedId),
    [selectedId],
  )

  // Al cambiar la selección, abrimos el popup del marcador correspondiente.
  useEffect(() => {
    const marker = markerRefs.current[selectedId]
    if (marker) marker.openPopup()
  }, [selectedId])

  // ── Animaciones de entrada (IntersectionObserver + GSAP) ──
  useRevealOnScroll(sectionRef, [
    // Cabecera: aparece al entrar la sección en viewport.
    { targets: '[data-ra="head"] > *', y: 30, stagger: 0.12 },
    // Tarjetas de región: cascada desde la izquierda.
    {
      targets: '[data-ra="card"]',
      trigger: '[data-ra="list"]',
      y: 0,
      x: -30,
      duration: 0.7,
    },
    // Marco del mapa: solo opacidad (un transform rompería los tiles).
    { targets: '[data-ra="map"]', trigger: '[data-ra="map"]', y: 0, duration: 1.1 },
  ])

  return (
    <section
      ref={sectionRef}
      id="analisis"
      className="relative w-full bg-condor-navy px-6 py-24 md:px-12 lg:py-32"
    >
      {/* Cabecera de la sección */}
      <div data-ra="head" className="mx-auto mb-14 max-w-6xl">
        <span className="flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.35em] text-condor-red">
          <span className="h-px w-8 bg-condor-red" />
          Sector 02 — Vigilancia Regional
        </span>
        <h2 className="mt-4 font-display text-5xl leading-none tracking-wide text-condor-text md:text-7xl">
          ANÁLISIS <span className="text-condor-red">REGIONAL</span>
        </h2>
        <p className="mt-5 max-w-2xl font-body text-base font-light leading-relaxed tracking-wide text-condor-text/60 md:text-lg">
          Monitoreo en tiempo real de los focos de tensión que reconfiguran el
          equilibrio global. Selecciona un sector para desplegar su evaluación de
          inteligencia.
        </p>
      </div>

      {/* Layout: lista de sectores | mapa */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.85fr)_1.6fr]">
        {/* ── Columna izquierda: selector de sectores ── */}
        <div data-ra="list" className="flex flex-col gap-3">
          {REGIONS.map((r) => {
            const isActive = r.id === selectedId
            const color = THREAT_COLORS[r.threat]
            return (
              <button
                key={r.id}
                data-ra="card"
                type="button"
                onClick={() => setSelectedId(r.id)}
                className={`glass-card group cursor-crosshair px-5 py-4 text-left transition-all duration-300 ${
                  isActive
                    ? 'border-condor-red/60 bg-condor-red/[0.07]'
                    : 'hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-xl tracking-wide text-condor-text">
                    {r.name}
                  </span>
                  {/* Etiqueta de amenaza */}
                  <span
                    className="font-mono text-[0.6rem] uppercase tracking-[0.2em]"
                    style={{ color }}
                  >
                    ◉ {r.threat}
                  </span>
                </div>
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-condor-text/45">
                  {r.sub}
                </span>
              </button>
            )
          })}
        </div>

        {/* ── Columna derecha: mapa Leaflet ── */}
        <div
          data-ra="map"
          className="glass-card relative h-[420px] overflow-hidden p-0 lg:h-[560px]"
        >
          <MapContainer
            center={[selected.lat, selected.lng]}
            zoom={selected.zoom}
            scrollWheelZoom={false}
            className="h-full w-full"
            zoomControl={true}
          >
            {/* Tiles de OpenStreetMap (sin API key). El look dark se logra con un
                filtro CSS aplicado solo al panel de tiles (.leaflet-tile-pane),
                de modo que marcadores y popups conservan su color. */}
            <TileLayer
              url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              maxZoom={19}
            />

            {/* Marcadores de cada foco */}
            {REGIONS.map((r) => (
              <Marker
                key={r.id}
                position={[r.lat, r.lng]}
                icon={makeMarkerIcon(r.id === selectedId)}
                eventHandlers={{ click: () => setSelectedId(r.id) }}
                ref={(el) => {
                  if (el) markerRefs.current[r.id] = el
                }}
              >
                <Popup>
                  <strong style={{ color: THREAT_COLORS[r.threat] }}>
                    {r.name}
                  </strong>
                  <br />
                  {r.sub} · Amenaza: {r.threat}
                </Popup>
              </Marker>
            ))}

            <MapController region={selected} />
          </MapContainer>

          {/* Panel de inteligencia superpuesto (glassmorphism) */}
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-[1000] sm:right-auto sm:max-w-xs">
            <div className="glass-card p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-lg tracking-wide text-condor-text">
                  {selected.name}
                </span>
                <span
                  className="font-mono text-[0.6rem] uppercase tracking-[0.2em]"
                  style={{ color: THREAT_COLORS[selected.threat] }}
                >
                  ◉ {selected.threat}
                </span>
              </div>

              <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-condor-red">
                {selected.focus}
              </p>

              {/* Índice de estabilidad */}
              <div className="mt-3">
                <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.15em] text-condor-text/50">
                  <span>Índice de estabilidad</span>
                  <span>{selected.stability}%</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${selected.stability}%`,
                      backgroundColor: THREAT_COLORS[selected.threat],
                    }}
                  />
                </div>
              </div>

              <p className="mt-3 font-body text-sm font-light leading-snug text-condor-text/70">
                {selected.note}
              </p>
            </div>
          </div>

          {/* Badge LIVE en la esquina superior derecha */}
          <div className="pointer-events-none absolute right-4 top-4 z-[1000] flex items-center gap-2 rounded-full border border-condor-red/40 bg-black/60 px-3 py-1 backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-condor-red" />
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-condor-text/80">
              Live Feed
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
