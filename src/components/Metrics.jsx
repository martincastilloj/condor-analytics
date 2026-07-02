import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import useRevealOnScroll from '../hooks/useRevealOnScroll'

/**
 * Contador animado: cuenta de 0 al valor objetivo cuando SU elemento entra en
 * viewport (IntersectionObserver — geometría nativa, inmune a desfases de
 * layout). `static` permite valores no numéricos (p. ej. "24/7") sin animación.
 */
function Counter({ to, suffix = '', decimals = 0, static: isStatic, text }) {
  const ref = useRef(null)

  useEffect(() => {
    if (isStatic) return
    const el = ref.current
    const obj = { v: 0 }

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        gsap.to(obj, {
          v: to,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = obj.v.toFixed(decimals) + suffix
          },
        })
      },
      // Sin zona muerta: cuenta en cuanto el número asoma (robusto en deep-links).
      { rootMargin: '0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [to, suffix, decimals, isStatic])

  if (isStatic) return <span ref={ref}>{text}</span>
  return <span ref={ref}>0{suffix}</span>
}

/** Indicadores clave (datos de muestra). */
const STATS = [
  { to: 142, suffix: '', label: 'Países bajo cobertura' },
  { to: 8.7, suffix: 'K', decimals: 1, label: 'Señales analizadas / día' },
  { to: 96, suffix: '%', label: 'Precisión de pronóstico' },
  { static: true, text: '24/7', label: 'Operación continua' },
]

export default function Metrics() {
  const sectionRef = useRef(null)

  // Entrada en cascada de las columnas (IO + GSAP).
  useRevealOnScroll(sectionRef, [
    { targets: '[data-mx="item"]', y: 28, duration: 0.8, stagger: 0.12 },
  ])

  return (
    <section
      ref={sectionRef}
      className="relative w-full border-y border-condor-red/15 bg-condor-black px-6 py-16 md:px-12"
    >
      {/* Glow rojo tenue de fondo */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 100% at 50% 50%, rgba(200,16,46,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            data-mx="item"
            className="relative flex flex-col items-center text-center"
          >
            {/* Divisor vertical (excepto en la primera columna de cada fila) */}
            {i % 4 !== 0 && (
              <span className="absolute left-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-white/10 md:block" />
            )}
            <span className="mb-1 block h-px w-8 bg-condor-red" />
            <span className="font-display text-5xl leading-none tracking-wide text-condor-text md:text-6xl">
              <Counter {...s} />
            </span>
            <span className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-condor-text/50">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
