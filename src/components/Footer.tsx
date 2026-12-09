import { useRef } from 'react'
import { CONTACT, NAV } from '../data'
import { goTo, gsap, useGSAP, reducedMotion } from '../lib/gsap'

export default function Footer() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.from('.ft-char', {
        yPercent: 100,
        duration: 1.2,
        stagger: 0.04,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.ft-big', start: 'top 95%' },
      })
    },
    { scope: root },
  )

  return (
    <footer ref={root} className="relative overflow-hidden pt-24">
      <div className="container-x grid gap-12 border-t border-white/10 pt-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="display text-4xl md:text-5xl">
            Kuch. Intizom. <span className="text-bordo-hi">Natija.</span>
          </p>
          <p className="mt-4 max-w-sm text-sm text-white/50">Urganchdagi premium fitness klub. Basseyn · Sauna · Hammom.</p>
        </div>
        <nav aria-label="Pastki menyu" className="md:col-span-4">
          <p className="eyebrow mb-5">Menyu</p>
          <ul className="grid grid-cols-2 gap-y-3 text-sm">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); goTo(n.id) }} className="text-white/70 transition-colors hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="eyebrow mb-5">Aloqa</p>
          <ul className="space-y-3 text-sm text-white/70">
            <li><a href={CONTACT.phoneHref} className="hover:text-white">{CONTACT.phone}</a></li>
            <li><a href={CONTACT.instagramHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram {CONTACT.instagram}</a></li>
            <li>{CONTACT.hours[0].days}: {CONTACT.hours[0].time}</li>
          </ul>
        </div>
      </div>

      <div className="ft-big container-x mt-16 overflow-hidden" aria-hidden>
        <div className="display flex justify-between text-[19vw] leading-[0.8] xl:text-[17rem]">
          {'FIT LEADER'.split('').map((c, i) => (
            <span key={i} className={`ft-char inline-block ${i < 3 ? 'text-bordo' : ''}`}>{c === ' ' ? ' ' : c}</span>
          ))}
        </div>
      </div>

      <div className="container-x flex flex-col items-start justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/40 sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} FIT LEADER. Barcha huquqlar himoyalangan.</span>
        <button onClick={() => goTo('bosh')} className="uppercase tracking-[0.2em] transition-colors hover:text-white">
          Yuqoriga ↑
        </button>
      </div>
    </footer>
  )
}
