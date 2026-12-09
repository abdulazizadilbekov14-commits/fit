import { useRef, useState } from 'react'
import { SERVICES, img } from '../data'
import { useReveal } from '../lib/reveal'
import { gsap, useGSAP, reducedMotion } from '../lib/gsap'
import { Lines, SectionLabel } from './ui'

export default function Services() {
  const root = useRef<HTMLElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<number | null>(null)
  useReveal(root)

  // Kursorni kuzatuvchi rasm (faqat katta ekranlarda)
  const { contextSafe } = useGSAP(() => { gsap.set(preview.current, { xPercent: -50, yPercent: -50 }) }, { scope: root })
  const onMove = contextSafe((e: React.MouseEvent) => {
    if (!preview.current || reducedMotion()) return
    gsap.to(preview.current, { x: e.clientX, y: e.clientY, duration: 0.7, ease: 'power3.out' })
  })

  return (
    <section ref={root} id="xizmatlar" data-title="Xizmatlar" className="relative py-28 md:py-40">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <SectionLabel index="02">Xizmatlar</SectionLabel>
            <Lines className="display mt-8 text-[15vw] md:text-[8.5rem]" lines={['Sizning', <><span className="text-bordo-hi">yo‘nalishingiz</span></>]} />
          </div>
          <p className="max-w-sm text-white/60" data-reveal="fade">
            Beshta yo‘nalish — bitta maqsad. Har bir dastur professional murabbiylar tomonidan ishlab chiqilgan.
          </p>
        </div>

        <ul className="mt-16 border-t border-white/15 md:mt-24" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
          {SERVICES.map((s, i) => (
            <li
              key={s.title}
              onMouseEnter={() => setHover(i)}
              className="group relative border-b border-white/15"
              data-reveal="fade"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-bordo transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100 max-lg:hidden" />
              <div className="relative grid items-center gap-5 py-8 md:grid-cols-12 md:py-10">
                <span className="font-display text-lg text-bordo-hi transition-colors group-hover:text-white md:col-span-1">0{i + 1}</span>
                <h3 className="display text-5xl transition-transform duration-500 md:col-span-6 md:text-7xl lg:group-hover:translate-x-4 xl:text-8xl">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/60 transition-colors group-hover:text-white/85 md:col-span-4">{s.text}</p>
                <span className="hidden text-right text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white/40 group-hover:text-white md:col-span-1 md:block">
                  {s.tag}
                </span>
                {/* Mobil va planshet uchun rasm */}
                <div className="overflow-hidden lg:hidden md:col-span-12" data-reveal="img">
                  <img src={img(s.image, 1000)} alt={s.title} loading="lazy" className="aspect-[16/9] w-full object-cover" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Kursor ortidan suzuvchi katta rasm */}
      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[440px] w-[340px] lg:block"
      >
        <div
          className={`relative h-full w-full overflow-hidden transition-[clip-path,opacity] duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${
            hover === null ? 'opacity-0 [clip-path:inset(50%_50%_50%_50%)]' : 'opacity-100 [clip-path:inset(0%_0%_0%_0%)]'
          }`}
        >
          {SERVICES.map((s, i) => (
            <img
              key={s.image}
              src={img(s.image, 700)}
              alt=""
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ${
                hover === i ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
