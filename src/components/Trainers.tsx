import { useRef } from 'react'
import { TRAINERS, img } from '../data'
import { useReveal } from '../lib/reveal'
import { Lines, SectionLabel } from './ui'

export default function Trainers() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section ref={root} id="murabbiylar" data-title="Murabbiylar" className="relative py-28 md:py-40">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel index="03">Murabbiylar</SectionLabel>
            <Lines className="display mt-8 text-[15vw] md:text-[8.5rem]" lines={['Sizning', <><span className="text-bordo-hi">jamoangiz</span></>]} />
          </div>
          <p className="text-white/60 md:col-span-4" data-reveal="fade">
            Sertifikatlangan mutaxassislar. Ular sizga nafaqat mashq qilishni, balki natijani saqlab qolishni ham o‘rgatadi.
          </p>
        </div>

        <div className="mt-16 grid gap-x-5 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
          {TRAINERS.map((t, i) => (
            <article key={i} className={`group ${i % 2 === 1 ? 'lg:mt-24' : ''}`} data-reveal="fade" data-delay={String(i * 0.08)}>
              <div className="relative overflow-hidden bg-graphite" data-reveal="img">
                <img
                  src={img(t.image, 800)}
                  alt={`${t.name} — ${t.role}`}
                  loading="lazy"
                  style={{ objectPosition: t.pos, ...('zoom' in t ? { transform: `scale(${t.zoom})`, transformOrigin: '50% 0%' } : {}) }}
                  className="aspect-[4/5] w-full object-cover grayscale transition-[transform,filter] duration-[1.2s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute left-0 top-0 bg-bordo px-3 py-2 font-display text-sm">0{i + 1}</span>
                {t.exp > 0 && (<div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <div>
                    <p className="display text-5xl leading-none">{t.exp}</p>
                    <p className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-white/70">yillik tajriba</p>
                  </div>
                </div>)}
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-bordo-hi transition-transform duration-700 group-hover:scale-x-100" />
              </div>
              <h3 className="display mt-5 text-3xl">{t.name}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">{t.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
