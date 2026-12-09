import { useRef } from 'react'
import { gsap, useGSAP, reducedMotion } from '../lib/gsap'

/**
 * Butun sayt orqasida suzib, yaltirab turuvchi qizil "blur" doiralar va mayda uchqunlar.
 * Gradient (filter: blur emas) ishlatilgani uchun tez ishlaydi.
 */
const ORBS = [
  { top: '4%', left: '-10%', size: 46, color: '236,68,32', o: 0.6 },
  { top: '30%', left: '70%', size: 52, color: '184,13,20', o: 0.6 },
  { top: '58%', left: '-12%', size: 50, color: '184,13,20', o: 0.5 },
  { top: '72%', left: '62%', size: 44, color: '255,122,47', o: 0.45 },
  { top: '80%', left: '20%', size: 40, color: '236,68,32', o: 0.5 },
]

const SPARKS = Array.from({ length: 26 }, (_, i) => ({
  top: `${(i * 37) % 100}%`,
  left: `${(i * 61 + 7) % 100}%`,
  size: 2 + ((i * 13) % 4),
}))

export default function GlowBackground() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.utils.toArray<HTMLElement>('.glow-orb').forEach((el, i) => {
        // Sekin suzish
        gsap.to(el, {
          xPercent: gsap.utils.random(-18, 18),
          yPercent: gsap.utils.random(-14, 14),
          duration: gsap.utils.random(9, 14),
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: i * 0.4,
        })
        // Yaltirash (pulsatsiya)
        gsap.to(el, {
          scale: gsap.utils.random(1.12, 1.25),
          opacity: '+=0.25',
          duration: gsap.utils.random(2.6, 4),
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
      })
      gsap.utils.toArray<HTMLElement>('.glow-spark').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.4 },
          {
            opacity: gsap.utils.random(0.5, 1),
            scale: 1,
            duration: gsap.utils.random(1.2, 2.4),
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            delay: gsap.utils.random(0, 3),
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-black">
      {ORBS.map((o, i) => (
        <span
          key={i}
          className="glow-orb absolute rounded-full"
          style={{
            top: o.top,
            left: o.left,
            width: `${o.size}vw`,
            height: `${o.size}vw`,
            opacity: o.o,
            background: `radial-gradient(circle, rgba(${o.color},0.8) 0%, rgba(${o.color},0.3) 35%, transparent 68%)`,
          }}
        />
      ))}
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="glow-spark absolute rounded-full bg-[#ff9a5a]"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, boxShadow: '0 0 10px 2px rgba(255,122,47,0.7)' }}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.45)_100%)]" />
    </div>
  )
}
