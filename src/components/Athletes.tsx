import { useRef } from 'react'
import { ATHLETES } from '../data'
import { useReveal } from '../lib/reveal'
import { Lines, SectionLabel } from './ui'

function Play() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 drop-shadow" fill="currentColor" aria-hidden>
      <path d="M7 4l13 8-13 8z" />
    </svg>
  )
}

export default function Athletes() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section ref={root} id="chempionlar" data-title="Chempionlar" className="relative overflow-hidden py-28 md:py-40">
      <div className="pointer-events-none absolute -left-40 top-40 h-[50vh] w-[50vw] rounded-full bg-bordo/20 blur-[140px]" />

      <div className="container-x relative">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel index="04">Chempionlar</SectionLabel>
            <Lines
              className="display mt-8 text-[14vw] md:text-[8.5rem]"
              lines={['Fit Leader', <><span className="brand-text">faxrlari</span></>]}
            />
          </div>
          <p className="text-white/60 md:col-span-4" data-reveal="fade">
            Fit Leader sahnasida g‘olib bo‘lgan bodibilder va pauerlifting ustalari. Ularning natijasi — intizom va har
            kungi mashg‘ulot mahsuli.
          </p>
        </div>

        {/* Musobaqa banneri */}
        <figure className="relative mt-16 overflow-hidden rounded-3xl md:mt-24" data-reveal="img">
          <div className="grid md:grid-cols-12">
            <div className="relative h-[380px] md:col-span-5 md:h-[520px]">
              <img src="/ig/p05.jpg" alt="Fit Leader zalidagi musobaqa g‘oliblari" loading="lazy" className="h-full w-full object-cover object-[50%_45%]" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/80 max-md:bg-gradient-to-t max-md:from-black" />
            </div>
            <figcaption className="relative flex flex-col justify-center gap-6 bg-graphite p-8 md:col-span-7 md:p-14">
              <span className="eyebrow">10-noyabr, 2026 · Fit Leader, Urganch</span>
              <p className="display text-5xl md:text-7xl">
                Sahna — <span className="brand-text">bizning zalda</span>
              </p>
              <p className="max-w-lg text-white/65">
                Klub zalida o‘tgan bellashuv g‘oliblari medal va sovrinlar bilan taqdirlandi. Ishtirokchilar orasida IFBB PRO
                kartasi egasi ham bor edi.
              </p>
              <div className="flex flex-wrap gap-3">
                {ATHLETES.map((a) => (
                  <a
                    key={a.handle}
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-sm font-semibold transition-colors hover:border-bordo-hi"
                  >
                    <span className="text-lg">{a.place}</span> @{a.handle}
                  </a>
                ))}
              </div>
            </figcaption>
          </div>
        </figure>

        {/* Instagram uslubidagi profil kartalari */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {ATHLETES.map((a) => (
            <article key={a.handle} className="overflow-hidden rounded-3xl border border-white/10 bg-coal" data-reveal="fade">
              <div className="relative h-40 overflow-hidden md:h-48">
                <img src={a.cover} alt="" loading="lazy" className="h-full w-full object-cover object-center opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/30 to-transparent" />
                <span className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] backdrop-blur">
                  {a.sport}
                </span>
              </div>

              <div className="-mt-14 px-6 pb-7 md:px-8">
                <div className="flex items-end justify-between gap-4">
                  <a href={a.href} target="_blank" rel="noopener noreferrer" className="story-ring relative block shrink-0" aria-label={`@${a.handle} Instagram`}>
                    <span className="block rounded-full bg-coal p-[3px]">
                      <img src={a.avatar} alt={a.name} loading="lazy" className="h-24 w-24 rounded-full object-cover" style={{ objectPosition: a.avatarPos }} />
                    </span>
                    <span className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full bg-coal text-xl">{a.place}</span>
                  </a>
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-grad rounded-lg px-5 py-2.5 text-xs font-bold transition-transform hover:scale-105"
                  >
                    Kuzatish
                  </a>
                </div>

                <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-xl font-extrabold">{a.name}</h3>
                  <span className="flex items-center gap-1 text-sm text-white/55">
                    @{a.handle}
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-bordo-hi" fill="currentColor" aria-hidden>
                      <path d="M12 1l2.6 2.2 3.4-.4.9 3.3 3 1.7-1.2 3.2 1.2 3.2-3 1.7-.9 3.3-3.4-.4L12 23l-2.6-2.2-3.4.4-.9-3.3-3-1.7 1.2-3.2L2.1 8.8l3-1.7.9-3.3 3.4.4z" />
                      <path d="M10.5 15.5l-3-3 1.4-1.4 1.6 1.6 4.6-4.6 1.4 1.4z" fill="#0a0a0a" />
                    </svg>
                  </span>
                </div>
                <p className="mt-1 text-sm">
                  <span className="font-bold">{a.followers}</span> <span className="text-white/55">kuzatuvchi</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{a.bio}</p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {a.titles.map((t) => (
                    <li key={t.text} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium">
                      <span>{t.icon}</span>
                      {t.text}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 grid grid-cols-3 gap-1">
                  {a.posts.map((p) => (
                    <a
                      key={p.image}
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative aspect-[3/4] overflow-hidden bg-graphite"
                      aria-label={`${a.name}: ${p.label} — Instagram’da ko‘rish`}
                    >
                      <img src={p.image} alt={p.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <span className="absolute right-2 top-2 text-white">
                        <Play />
                      </span>
                      <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 to-transparent p-2 text-[0.65rem] font-semibold opacity-0 transition-opacity group-hover:opacity-100">
                        {p.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
