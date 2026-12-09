import { useRef } from 'react'
import { gsap, useGSAP, reducedMotion } from '../lib/gsap'

export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      document.documentElement.style.overflow = 'hidden'
      const finish = () => {
        document.documentElement.style.overflow = ''
        onDone()
      }
      if (reducedMotion()) {
        gsap.set(root.current, { display: 'none' })
        finish()
        return
      }
      const counter = { v: 0 }
      const tl = gsap.timeline()
      tl.from('.pl-letter', { yPercent: 110, duration: 0.9, stagger: 0.04, ease: 'power4.out' })
        .to(counter, {
          v: 100,
          duration: 1.4,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, '0')
          },
        }, 0.2)
        .to('.pl-bar', { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.2)
        .to('.pl-letter', { yPercent: -110, duration: 0.6, stagger: 0.025, ease: 'power3.in' })
        .to('.pl-meta', { opacity: 0, duration: 0.3 }, '<')
        .to('.pl-red', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.1')
        .to(root.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.75')
        .add(finish, '-=0.55')
        .set(root.current, { display: 'none' })
    },
    { scope: root },
  )

  const word = 'FIT LEADER'.split('')

  return (
    <div ref={root} className="fixed inset-0 z-[100] bg-black" aria-hidden>
      <div className="pl-red absolute inset-0 translate-y-full bg-bordo" />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="overflow-hidden">
          <div className="display flex text-[16vw] md:text-[9vw]">
            {word.map((c, i) => (
              <span key={i} className={`pl-letter inline-block ${i < 3 ? 'text-bordo-hi' : ''}`}>
                {c === ' ' ? ' ' : c}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="pl-meta absolute inset-x-0 bottom-10 container-x flex items-end justify-between">
        <span className="eyebrow">Kuch. Intizom. Natija.</span>
        <span ref={count} className="font-display text-5xl md:text-7xl">000</span>
      </div>
      <div className="pl-meta absolute bottom-0 left-0 h-[3px] w-full">
        <div className="pl-bar h-full origin-left scale-x-0 bg-bordo" />
      </div>
    </div>
  )
}
