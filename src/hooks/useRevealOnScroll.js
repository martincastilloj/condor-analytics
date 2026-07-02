import { useLayoutEffect } from 'react'
import gsap from 'gsap'

/**
 * Reveal-on-scroll robusto basado en IntersectionObserver + red de seguridad.
 *
 * Por qué no ScrollTrigger: ScrollTrigger cachea posiciones de scroll al crear
 * los triggers; los cambios tardíos de layout (webfonts, texturas del globo,
 * tiles del mapa) las dejan desfasadas y el contenido puede quedar oculto
 * (opacity 0) para siempre. IntersectionObserver usa la geometría REAL del
 * navegador en el momento del scroll: si el elemento está en viewport, dispara.
 *
 * Garantía: nada queda invisible. Dos capas:
 *   1) IntersectionObserver revela al entrar en viewport (uso normal).
 *   2) Red de seguridad tras `load` + timeouts: si un grupo sigue oculto pero
 *      su trigger YA está dentro del viewport (p. ej. un IO que se perdió un
 *      frame durante un reflow, o un deep-link), lo revela igualmente.
 *
 * Uso:
 *   useRevealOnScroll(sectionRef, [
 *     { targets: '[data-x="head"] > *', y: 30, stagger: 0.12 },
 *     { targets: '[data-x="card"]', trigger: '[data-x="grid"]', y: 40 },
 *   ])
 *
 * - `targets`: selector (dentro de la sección) de los elementos a animar.
 * - `trigger`: selector del elemento observado (default: el 1er target, o la
 *   sección si el grupo no tiene targets). Observar un elemento acotado es más
 *   fiable que observar una sección altísima.
 * - `y`/`x`: desplazamiento inicial (0 = solo fade, útil sobre Leaflet).
 * - Cada grupo anima UNA vez y desconecta su observer.
 */
export default function useRevealOnScroll(scopeRef, groups) {
  useLayoutEffect(() => {
    const scope = scopeRef.current
    if (!scope) return

    const cleanups = groups.map((g) => {
      const {
        targets,
        trigger,
        y = 30,
        x = 0,
        stagger = 0.1,
        duration = 0.9,
        delay = 0,
        onReveal, // callback opcional (p. ej. disparar un contador)
      } = g

      const els = targets ? Array.from(scope.querySelectorAll(targets)) : []
      // Trigger explícito → ese elemento; si no, el primer target (acotado);
      // si el grupo no tiene targets, la sección.
      const triggerEl = trigger
        ? scope.querySelector(trigger)
        : els[0] || scope
      if (!triggerEl || (targets && els.length === 0)) return () => {}

      // Estado inicial oculto — lo aplica solo JS, así que sin JS (o si algo
      // fallara antes de observar) el contenido simplemente se ve.
      if (els.length) gsap.set(els, { opacity: 0, y, x })

      let done = false
      const reveal = () => {
        if (done) return
        done = true
        io.disconnect()
        if (els.length) {
          gsap.to(els, {
            opacity: 1,
            y: 0,
            x: 0,
            duration,
            delay,
            stagger,
            ease: 'power3.out',
            overwrite: true,
          })
        }
        onReveal?.()
      }

      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) reveal()
        },
        // Sin margen: dispara en cuanto CUALQUIER pixel del trigger es visible.
        // (Un rootMargin negativo "estético" crea una zona muerta: si el
        // usuario aterriza por deep-link con el trigger asomando poco, el
        // contenido quedaría oculto hasta scrollear más. Robustez primero.)
        { rootMargin: '0px' },
      )
      io.observe(triggerEl)

      // Red de seguridad: revela si el trigger ya está en viewport pero el IO
      // no disparó (frame perdido en un reflow, scroll instantáneo, etc.).
      const safety = () => {
        if (done) return
        const r = triggerEl.getBoundingClientRect()
        const inView = r.top < window.innerHeight && r.bottom > 0
        if (inView) reveal()
      }
      const t1 = setTimeout(safety, 1200)
      const t2 = setTimeout(safety, 2600)
      window.addEventListener('load', safety)

      return () => {
        io.disconnect()
        clearTimeout(t1)
        clearTimeout(t2)
        window.removeEventListener('load', safety)
        if (els.length) gsap.set(els, { clearProps: 'opacity,transform' })
      }
    })

    return () => cleanups.forEach((fn) => fn())
    // groups es estable por construcción (literal en cada componente).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
