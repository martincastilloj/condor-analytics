import { useEffect, useState } from 'react'

// Enlaces del nav -> ids de sección (deben coincidir con los <section id="...">).
const LINKS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'analisis', label: 'Análisis' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'contacto', label: 'Contacto' },
]

/** Emblema Condor: anillo + ave planeando (estética insignia militar). */
function CondorMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-9 w-9 text-condor-red"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: 'drop-shadow(0 0 6px rgba(200,16,46,0.55))' }}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="27"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.4"
      />
      <path
        d="M12 34 Q24 24 32 31 Q40 24 52 34"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 31 L32 38"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="32" cy="22" r="1.7" fill="currentColor" />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false) // fondo sólido al hacer scroll
  const [active, setActive] = useState('inicio') // sección visible (scroll-spy)
  const [open, setOpen] = useState(false) // menú móvil

  // Cambia el fondo del nav tras desplazarse un poco.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: marca activa la sección que cruza la franja superior-central.
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean,
    )
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const handleNav = () => setOpen(false) // cierra el menú móvil al navegar

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'border-b border-condor-red/30 bg-black/85'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10">
        {/* ── Logo + marca ── */}
        <a href="#inicio" onClick={handleNav} className="flex items-center gap-3">
          <CondorMark />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl tracking-[0.12em] text-condor-text">
              CONDOR ANALYTICS
            </span>
            <span className="mt-0.5 font-mono text-[0.5rem] uppercase tracking-[0.28em] text-condor-red">
              Geopolitical Intelligence
            </span>
          </span>
        </a>

        {/* ── Links desktop ── */}
        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => {
            const isActive = active === l.id
            return (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={handleNav}
                  className={`group relative font-mono text-[0.72rem] uppercase tracking-[0.2em] transition-colors duration-200 ${
                    isActive
                      ? 'text-condor-text'
                      : 'text-condor-text/55 hover:text-condor-text'
                  }`}
                >
                  {l.label}
                  {/* Subrayado: lleno si activo, crece al hover si no */}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-condor-red transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        {/* ── CTA desktop (relleno rojo al hover) ── */}
        <a
          href="#contacto"
          onClick={handleNav}
          className="group relative hidden overflow-hidden border border-condor-red px-5 py-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-condor-red md:inline-block"
        >
          <span className="absolute inset-0 -translate-x-full bg-condor-red transition-transform duration-300 group-hover:translate-x-0" />
          <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
            Solicitar Briefing
          </span>
        </a>

        {/* ── Botón hamburguesa (móvil) ── */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="text-condor-text md:hidden"
          aria-label="Menú"
          aria-expanded={open}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </>
            ) : (
              <>
                <path d="M3 6h18" />
                <path d="M3 12h18" />
                <path d="M3 18h18" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* ── Panel móvil ── */}
      {open && (
        <div className="flex flex-col gap-1 border-t border-condor-red/20 bg-black/95 px-6 py-4 backdrop-blur-md md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={handleNav}
              className={`py-2 font-mono text-sm uppercase tracking-[0.2em] ${
                active === l.id ? 'text-condor-red' : 'text-condor-text/70'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={handleNav}
            className="mt-2 border border-condor-red px-5 py-2 text-center font-mono text-[0.65rem] uppercase tracking-[0.2em] text-condor-red"
          >
            Solicitar Briefing
          </a>
        </div>
      )}
    </header>
  )
}
