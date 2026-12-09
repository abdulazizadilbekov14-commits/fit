import { useRef } from 'react'
import { PLANS, PROMO } from '../data'

import { useReveal } from '../lib/reveal'
import { Arrow, Button, Lines, SectionLabel } from './ui'
import NewYearDecor from './NewYearDecor'

const toNum = (s: string) => Number(s.replace(/\s/g, ''))

export default function Plans({ onSignup }: { onSignup: (plan?: string) => void }) {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section ref={root} id="azolik" data-title="A'zolik" className="relative overflow-hidden bg-gradient-to-b from-black/40 via-[#140405]/80 to-black/40 py-28 md:py-40">
      <div
        aria-hidden
        className="display pointer-events-none absolute inset-x-0 top-[18%] select-none text-center text-[34vw] leading-none text-white/[0.03] md:text-[24vw]"
        data-parallax="0.25"
      >
        2027
      </div>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 h-[60vh] w-[70vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(236,68,32,0.28),transparent_65%)]" />

      <NewYearDecor />

      <div className="container-x relative z-10 pt-32 md:pt-40">
        <div className="text-center">
          <div className="flex justify-center">
            <SectionLabel index="05">Yangi yil aksiyasi</SectionLabel>
          </div>
          <Lines
            className="display mt-8 text-[13vw] md:text-[7.5rem]"
            lines={[<><span className="brand-text">2027</span>-yilga</>, 'birga qadam bos']}
          />
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/75" data-reveal="fade">
            Yangi yilni yangi o‘zing bilan boshla! ❄️ Archa ostidagi eng yaxshi sovg‘a — o‘zingga sarmoya.
          </p>
          <div className="mx-auto mt-8 inline-flex flex-col items-center gap-3" data-reveal="fade">
            <span className="rounded-full brand-grad px-5 py-2.5 text-[0.68rem] font-bold uppercase tracking-[0.25em] shadow-[0_0_40px_rgba(236,68,32,0.5)]">
              🎄 {PROMO.title}
            </span>
            <p className="max-w-lg text-sm text-white/55">{PROMO.text}</p>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:mt-24 lg:grid-cols-3 lg:gap-6" data-reveal="stagger">
          {PLANS.map((p) => (
            <article
              key={p.id}
              className={`group relative flex flex-col overflow-hidden border p-8 transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-2 md:p-10 ${
                p.featured ? 'border-transparent brand-grad' : 'border-white/12 bg-black'
              }`}
            >
              {!p.featured && (
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-bordo-hi transition-transform duration-700 group-hover:scale-x-100" />
              )}
              <div className="flex items-start justify-between">
                <div>
                  <p className={`text-[0.65rem] font-semibold uppercase tracking-[0.3em] ${p.featured ? 'text-white/75' : 'text-white/45'}`}>
                    {p.note}
                  </p>
                  <h3 className="display mt-3 text-5xl">{p.name}</h3>
                </div>
                {p.featured && (
                  <span className="rounded-full bg-black px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.2em]">Tavsiya</span>
                )}
              </div>

              <div className={`mt-10 border-y py-8 ${p.featured ? 'border-white/25' : 'border-white/10'}`}>
                <div className="flex items-center gap-3">
                  <span className={`text-lg font-semibold line-through ${p.featured ? 'text-white/60' : 'text-white/35'}`}>{p.oldPrice}</span>
                  <span className={`rounded px-2 py-0.5 text-[0.65rem] font-bold ${p.featured ? 'bg-black' : 'bg-bordo'}`}>
                    −{Math.round((1 - toNum(p.price) / toNum(p.oldPrice)) * 100)}%
                  </span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="display text-6xl md:text-7xl">{p.price}</span>
                  <span className="text-sm font-semibold text-white/60">so‘m</span>
                </div>
                <p className="mt-3 text-sm font-semibold">
                  Oyiga atigi <span className={p.featured ? 'text-white' : 'text-bordo-hi'}>{p.perMonth} so‘m</span>
                </p>
                <p className={`mt-2 text-xs uppercase tracking-[0.2em] ${p.featured ? 'text-white/75' : 'text-white/45'}`}>
                  Amal qilish muddati: <span className="font-bold text-white">{p.period}</span>
                </p>
              </div>

              <ul className="mt-8 flex-1 space-y-4">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed text-white/80">
                    <svg viewBox="0 0 16 16" className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? 'text-white' : 'text-bordo-hi'}`} aria-hidden>
                      <path d="M2 8.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <Button variant={p.featured ? 'light' : 'primary'} className="mt-10 w-full" onClick={() => onSignup(p.id)}>
                A'zo bo‘lish <Arrow />
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
