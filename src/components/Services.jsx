import { useRef } from 'react'
import useRevealOnScroll from '../hooks/useRevealOnScroll'

/* ── Iconos SVG inline (line icons, heredan el color de acento vía currentColor) ── */
const iconProps = {
  width: 26,
  height: 26,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const RadarIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 12 L20 7" />
    <path d="M12 3 V12 H21" opacity="0.5" />
  </svg>
)

const StrategyIcon = () => (
  <svg {...iconProps}>
    <circle cx="5" cy="6" r="2" />
    <circle cx="19" cy="9" r="2" />
    <circle cx="9" cy="18" r="2" />
    <path d="M6.7 7 L17.3 8.2 M7.6 16.4 L17.6 10.4 M6 8 L8.4 16" />
  </svg>
)

const EyeIcon = () => (
  <svg {...iconProps}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

const ShieldIcon = () => (
  <svg {...iconProps}>
    <path d="M12 3 4 6v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V6l-8-3Z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
)

const ChartIcon = () => (
  <svg {...iconProps}>
    <path d="M4 4v16h16" />
    <path d="M7 14l3-4 3 3 4-6" />
  </svg>
)

const ForecastIcon = () => (
  <svg {...iconProps}>
    <path d="M3 17l5-5 3 3 4-6" />
    <path d="M15 9l3 3" strokeDasharray="2 2" opacity="0.7" />
    <path d="M16 6l4 1-1 4" />
  </svg>
)

/**
 * Catálogo de servicios de inteligencia. `accent` (hex) se usa para texto inline;
 * `rgb` (canales) alimenta rgba(var(--accent-rgb), a) en el CSS para tintes/glow.
 * Colores brillantes de la paleta (rojo / cian / oro) por legibilidad sobre dark.
 */
const SERVICES = [
  {
    n: '01',
    accent: '#C8102E',
    rgb: '200, 16, 46',
    icon: RadarIcon,
    title: 'ANÁLISIS DE RIESGO',
    sub: 'Geopolitical Risk',
    tag: 'Evaluación de amenazas',
    desc: 'Cuantificamos la exposición a conflictos, sanciones e inestabilidad regional con modelos propios de riesgo país.',
  },
  {
    n: '02',
    accent: '#00D9FF',
    rgb: '0, 217, 255',
    icon: StrategyIcon,
    title: 'INTELIGENCIA ESTRATÉGICA',
    sub: 'Strategic Intelligence',
    tag: 'Escenarios · Doctrina',
    desc: 'Traducimos el ruido global en lecturas accionables sobre el equilibrio de poder y los movimientos de los actores clave.',
  },
  {
    n: '03',
    accent: '#D4A574',
    rgb: '212, 165, 116',
    icon: EyeIcon,
    title: 'MONITOREO OSINT',
    sub: 'Real-time Monitoring',
    tag: 'Vigilancia 24/7',
    desc: 'Seguimiento continuo de fuentes abiertas, flujos económicos y señales tempranas en los focos de tensión activos.',
  },
  {
    n: '04',
    accent: '#C8102E',
    rgb: '200, 16, 46',
    icon: ShieldIcon,
    title: 'ASESORÍA A DECISORES',
    sub: 'Executive Advisory',
    tag: 'Briefings confidenciales',
    desc: 'Acompañamos a directivos y organismos con informes a medida y sesiones de inteligencia para decisiones de alto impacto.',
  },
  {
    n: '05',
    accent: '#00D9FF',
    rgb: '0, 217, 255',
    icon: ChartIcon,
    title: 'INTELIGENCIA ECONÓMICA',
    sub: 'Economic Intelligence',
    tag: 'Recursos · Mercados',
    desc: 'Analizamos cadenas de suministro, energía y materias primas para anticipar choques de precios y cuellos de botella.',
  },
  {
    n: '06',
    accent: '#D4A574',
    rgb: '212, 165, 116',
    icon: ForecastIcon,
    title: 'ANÁLISIS PREDICTIVO',
    sub: 'Predictive Modeling',
    tag: 'Pronóstico de escenarios',
    desc: 'Proyectamos trayectorias plausibles mediante modelado de escenarios y simulación de respuestas de los actores.',
  },
]

export default function Services() {
  const sectionRef = useRef(null)

  // Entrada en cascada de cabecera y tarjetas al entrar en viewport.
  // IntersectionObserver (geometría nativa): no puede dejar contenido oculto.
  useRevealOnScroll(sectionRef, [
    { targets: '[data-sv="head"] > *', y: 30, stagger: 0.12 },
    {
      targets: '[data-sv="card"]',
      trigger: '[data-sv="grid"]',
      y: 40,
      duration: 0.7,
    },
  ])

  return (
    <section
      ref={sectionRef}
      id="servicios"
      className="relative w-full bg-gradient-to-b from-condor-navy to-condor-black px-6 py-24 md:px-12 lg:py-32"
    >
      {/* Cabecera */}
      <div data-sv="head" className="mx-auto mb-14 max-w-6xl">
        <span className="flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.35em] text-condor-red">
          <span className="h-px w-8 bg-condor-red" />
          Sector 03 — Capacidades
        </span>
        <h2 className="mt-4 font-display text-5xl leading-none tracking-wide text-condor-text md:text-7xl">
          NUESTROS <span className="text-condor-red">SERVICIOS</span>
        </h2>
        <p className="mt-5 max-w-2xl font-body text-base font-light leading-relaxed tracking-wide text-condor-text/60 md:text-lg">
          Un arsenal de inteligencia diseñado para anticipar el cambio antes de
          que ocurra. Cada capacidad opera de forma independiente o integrada en
          una célula de análisis completa.
        </p>
      </div>

      {/* Grid de servicios */}
      <div
        data-sv="grid"
        className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {SERVICES.map((s) => {
          const Icon = s.icon
          return (
            <article
              key={s.n}
              data-sv="card"
              className="service-card group cursor-crosshair"
              style={{ '--accent': s.accent, '--accent-rgb': s.rgb }}
            >
              {/* Número de índice (watermark) */}
              <span className="sc-num pointer-events-none absolute right-5 top-3 font-mono text-6xl font-bold leading-none">
                {s.n}
              </span>

              {/* Icono */}
              <div className="sc-icon mb-6 flex h-12 w-12 items-center justify-center rounded-lg border">
                <Icon />
              </div>

              {/* Título + subtítulo */}
              <h3 className="font-display text-2xl leading-none tracking-wide text-condor-text">
                {s.title}
              </h3>
              <p
                className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.22em]"
                style={{ color: s.accent }}
              >
                {s.sub}
              </p>

              {/* Descripción */}
              <p className="mt-4 font-body text-[0.95rem] font-light leading-relaxed text-condor-text/65">
                {s.desc}
              </p>

              {/* Tag inferior */}
              <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-condor-text/50">
                <span style={{ color: s.accent }}>◉</span>
                {s.tag}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
