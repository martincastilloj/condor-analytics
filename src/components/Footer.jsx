/** Emblema Condor reutilizado (versión compacta para el footer). */
function CondorMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-8 w-8 text-condor-red"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: 'drop-shadow(0 0 6px rgba(200,16,46,0.5))' }}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="27" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <path d="M12 34 Q24 24 32 31 Q40 24 52 34" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 31 L32 38" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="22" r="1.7" fill="currentColor" />
    </svg>
  )
}

const COLUMNS = [
  {
    title: 'Navegación',
    links: [
      { label: 'Inicio', href: '#inicio' },
      { label: 'Análisis Regional', href: '#analisis' },
      { label: 'Servicios', href: '#servicios' },
      { label: 'Contacto', href: '#contacto' },
    ],
  },
  {
    title: 'Capacidades',
    links: [
      { label: 'Análisis de Riesgo', href: '#servicios' },
      { label: 'Inteligencia Estratégica', href: '#servicios' },
      { label: 'Monitoreo OSINT', href: '#servicios' },
      { label: 'Análisis Predictivo', href: '#servicios' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacidad', href: '#' },
      { label: 'Términos', href: '#' },
      { label: 'Confidencialidad', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative w-full border-t border-condor-red/20 bg-condor-black px-6 pt-16 pb-8 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {/* Marca */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3">
              <CondorMark />
              <span className="font-display text-lg tracking-[0.12em] text-condor-text">
                CONDOR ANALYTICS
              </span>
            </div>
            <p className="mt-4 max-w-xs font-body text-sm font-light leading-relaxed text-condor-text/50">
              Inteligencia geopolítica en tiempo real para anticipar el cambio
              antes de que ocurra.
            </p>
          </div>

          {/* Columnas de enlaces */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-condor-red">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="font-body text-sm text-condor-text/55 transition-colors duration-200 hover:text-condor-text"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Barra inferior */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-condor-text/40">
            © 2026 Condor Analytics · Todos los derechos reservados
          </span>
          <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-condor-text/40">
            <span className="h-2 w-2 animate-pulse rounded-full bg-condor-red" />
            System Online
          </span>
        </div>
      </div>
    </footer>
  )
}
