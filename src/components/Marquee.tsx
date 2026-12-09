import { useRef } from 'react'
import { MARQUEE } from '../data'
import { gsap, useGSAP, reducedMotion, ScrollTrigger } from '../lib/gsap'

export default function Marquee() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      const loop = gsap.to('.mq-track', { xPercent: -50, duration: 28, ease: 'none', repeat: -1 })
      // Scroll tezligiga qarab tezlashadi
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = Math.min(Math.abs(self.getVelocity()) / 400, 4)
          const dir = self.direction === -1 ? -1 : 1
          gsap.to(loop, {
            timeScale: dir * (1 + v),
            duration: 0.25,
            overwrite: true,
            onComplete: () => { gsap.to(loop, { timeScale: dir, duration: 1.2, ease: 'power2.out' }) },
          })
        },
      })
    },
    { scope: root },
  )

  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div ref={root} className="relative overflow-hidden border-y border-white/10 brand-grad py-5 md:py-7" aria-hidden>
      <div className="mq-track flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {items.map((t, i) => (
              <span key={i} className="display flex items-center whitespace-nowrap px-6 text-4xl md:px-10 md:text-6xl">
                {t}
                <span className="ml-12 inline-block h-2.5 w-2.5 rotate-45 bg-black md:ml-20" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
