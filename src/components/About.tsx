import { useRef } from 'react'
import { ABOUT, img } from '../data'
import { useReveal } from '../lib/reveal'
import { gsap, useGSAP, reducedMotion } from '../lib/gsap'
import { Lines, SectionLabel } from './ui'

const PILLARS = [
  {
    word: 'Kuch',
    text: 'Tanangiz imkoniyatlari siz o‘ylagandan ham kattaroq.',
    bg: 'bg-black',
    fg: 'text-white',
    sub: 'text-white/60',
    image: '1583454110551-21f2fa2afe61',
  },
  {
    word: 'Intizom',
    text: 'Natija har kuni takrorlanadigan kichik qarorlardan tug‘iladi.',
    bg: 'bg-bordo',
    fg: 'text-white',
    sub: 'text-white/70',
    image: '1599058945522-28d584b6f0ff',
  },
  {
    word: 'Natija',
    text: 'Biz bilan maqsad — oxirgi nuqta emas, yangi boshlanish.',
    bg: 'bg-white',
    fg: 'text-black',
    sub: 'text-black/60',
    image: '1571019613454-1cb2f99b2d8b',
  },
]

export default function About() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.utils.toArray<HTMLElement>('.stat-num').forEach((el) => {
        const end = Number(el.dataset.value)
        const o = { v: 0 }
        gsap.to(o, {
          v: end,
          duration: 2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('ru-RU') },
        })
      })
      gsap.from('.pillar-word', {
        yPercent: 40,
        opacity: 0,
        duration: 1.3,
        stagger: 0.15,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.pillars', start: 'top 75%' },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="haqimizda" data-title="Biz haqimizda" className="relative pt-28 md:pt-40">
      <div className="container-x">
        <SectionLabel index="01">Biz haqimizda</SectionLabel>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Lines
            className="display text-[15vw] lg:col-span-8 lg:text-[9.5rem]"
            lines={[<>Oddiy sport</>, <>zali <span className="text-bordo-hi">emas.</span></>]}
          />
          <div className="flex flex-col justify-end lg:col-span-4 lg:pb-4">
            <p className="text-lg leading-relaxed text-white/75 md:text-xl" data-reveal="fade">
              <strong className="font-bold text-white">FIT LEADER</strong> — Urganchdagi premium fitness klub. Zamonaviy
              trenajyorlar, basseyn, sauna va hammom — barchasi bir joyda.
            </p>
          </div>
        </div>

        {/* Editorial rasmlar */}
        <div className="mt-16 grid gap-5 md:mt-24 md:grid-cols-12 md:gap-6">
          <figure className="relative overflow-hidden md:col-span-7 md:row-span-2" data-reveal="img">
            <div className="h-[60vh] overflow-hidden md:h-[88vh]">
              <img
                src={img(ABOUT.images[0], 1600)}
                alt="FIT LEADER zalining umumiy ko‘rinishi"
                loading="lazy"
                data-parallax="0.08"
                className="h-[116%] w-full object-cover grayscale-[30%]"
              />
            </div>
            <figcaption className="absolute bottom-5 left-5 eyebrow !text-white/80">Zal · 01</figcaption>
          </figure>

          <div className="flex flex-col justify-between gap-10 md:col-span-5 md:pl-6">
            <div className="grid grid-cols-2 gap-x-6 gap-y-10" data-reveal="stagger">
              {ABOUT.stats.map((s) => (
                <div key={s.label} className="border-t border-white/15 pt-5">
                  <div className="display text-5xl md:text-6xl">
                    <span className="stat-num" data-value={s.value}>{s.value.toLocaleString('ru-RU')}</span>
                    <span className="text-bordo-hi">{s.suffix}</span>
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/50">{s.label}</p>
                </div>
              ))}
            </div>
            <figure className="overflow-hidden" data-reveal="img" data-from="right">
              <img
                src={img(ABOUT.images[1], 1000)}
                alt="FIT LEADER zalida musobaqa g‘oliblari"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-[50%_40%]"
              />
            </figure>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-12">
          <p className="md:col-span-5 md:col-start-8 text-sm leading-relaxed text-white/55 md:pl-6" data-reveal="fade">
            Biz sport zalini mashg‘ulot joyi sifatida emas, xarakter shakllanadigan makon sifatida yaratdik. Premium
            jihozlar, tajribali murabbiylar va bir maqsad sari intiluvchi jamoa — barchasi bir joyda.
          </p>
        </div>
      </div>

      {/* Manifest: Qora / Bordo / Oq */}
      <div className="pillars mt-24 grid md:mt-36 md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <article key={p.word} className={`${p.bg} ${p.fg} group relative flex flex-col overflow-hidden`}>
            <div className="relative flex min-h-[420px] items-end justify-between gap-6 px-6 pb-8 pt-16 md:min-h-[620px] md:px-10">
              <div className="pillar-word">
                <h3 className="vertical display text-[7rem] leading-[0.8] md:text-[8.5rem] xl:text-[10rem]">
                  {p.word.toUpperCase()}
                </h3>
              </div>
              <div className="max-w-[13rem] pb-2 text-right">
                <span className={`font-display text-sm ${p.sub}`}>0{i + 1}</span>
                <p className={`mt-3 text-sm leading-relaxed ${p.sub}`}>{p.text}</p>
              </div>
            </div>
            <div className="h-64 overflow-hidden md:h-80">
              <img
                src={img(p.image, 900)}
                alt={`${p.word} — FIT LEADER`}
                loading="lazy"
                className="h-full w-full object-cover grayscale transition-[transform,filter] duration-[1.4s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-110 group-hover:grayscale-0"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
