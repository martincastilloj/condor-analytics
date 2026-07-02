import { useRef, useState } from 'react'
import useRevealOnScroll from '../hooks/useRevealOnScroll'

/** Líneas de "coordenadas" de contacto (estética intel). */
const COORDS = [
  { k: 'Canal seguro', v: 'briefing@condor-analytics.io' },
  { k: 'Operaciones', v: '+00 000 000 000' },
  { k: 'Sede', v: 'Nodo distribuido · Global' },
  { k: 'Horario', v: 'Vigilancia 24/7/365' },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', org: '', email: '', msg: '' })

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  // Sin backend: simulamos el envío mostrando un estado de confirmación.
  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  // Entrada de la sección al entrar en viewport (IO + GSAP).
  useRevealOnScroll(sectionRef, [
    { targets: '[data-ct="anim"]', y: 30, stagger: 0.12 },
  ])

  const inputClass =
    'w-full border border-white/15 bg-white/[0.03] px-4 py-3 font-body text-sm text-condor-text placeholder:text-condor-text/35 outline-none transition-colors duration-200 focus:border-condor-red'

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className="relative w-full bg-condor-black px-6 py-24 md:px-12 lg:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        {/* ── Columna izquierda: copy + coordenadas ── */}
        <div>
          <span
            data-ct="anim"
            className="flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.35em] text-condor-red"
          >
            <span className="h-px w-8 bg-condor-red" />
            Sector 05 — Contacto
          </span>
          <h2
            data-ct="anim"
            className="mt-4 font-display text-5xl leading-none tracking-wide text-condor-text md:text-7xl"
          >
            SOLICITAR <span className="text-condor-red">BRIEFING</span>
          </h2>
          <p
            data-ct="anim"
            className="mt-5 max-w-md font-body text-base font-light leading-relaxed tracking-wide text-condor-text/60 md:text-lg"
          >
            Abre un canal con nuestra célula de análisis. Toda solicitud se trata
            como confidencial y recibe respuesta en menos de 24 horas.
          </p>

          {/* Coordenadas */}
          <dl data-ct="anim" className="mt-10 space-y-4">
            {COORDS.map((c) => (
              <div
                key={c.k}
                className="flex items-center justify-between border-b border-white/10 pb-3"
              >
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-condor-text/45">
                  {c.k}
                </dt>
                <dd className="font-mono text-sm tracking-wide text-condor-text/80">
                  {c.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ── Columna derecha: formulario (glass) ── */}
        <div data-ct="anim" className="glass-card p-7 md:p-9">
          {sent ? (
            // Estado de confirmación tras "enviar"
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-condor-red text-condor-red">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12l4 4L19 7" />
                </svg>
              </div>
              <h3 className="mt-5 font-display text-3xl tracking-wide text-condor-text">
                SOLICITUD RECIBIDA
              </h3>
              <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-condor-text/50">
                Canal abierto · Respuesta en &lt; 24h
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Nombre"
                  className={inputClass}
                />
                <input
                  name="org"
                  value={form.org}
                  onChange={handleChange}
                  placeholder="Organización"
                  className={inputClass}
                />
              </div>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Email"
                className={inputClass}
              />
              <textarea
                name="msg"
                value={form.msg}
                onChange={handleChange}
                rows={5}
                placeholder="Describe tu requerimiento de inteligencia…"
                className={`${inputClass} resize-none`}
              />
              <button
                type="submit"
                className="group relative mt-1 overflow-hidden border border-condor-red px-6 py-3 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-condor-red"
              >
                <span className="absolute inset-0 -translate-x-full bg-condor-red transition-transform duration-300 group-hover:translate-x-0" />
                <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
                  Enviar solicitud
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
