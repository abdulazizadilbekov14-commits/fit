import { useCallback, useEffect, useRef, useState } from 'react'
import { BRAND, CONTACT, GALLERY, IG_PROFILE, img } from '../data'
import { useReveal } from '../lib/reveal'
import { gsap, useGSAP, reducedMotion } from '../lib/gsap'
import { Lines, SectionLabel } from './ui'


export default function Gallery() {
  const root = useRef<HTMLElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState<number | null>(null)
  useReveal(root)

  const close = useCallback(() => setCurrent(null), [])
  const step = useCallback((d: number) => setCurrent((c) => (c === null ? c : (c + d + GALLERY.length) % GALLERY.length)), [])

  useEffect(() => {
    if (current === null) return
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [current, close, step])

  useGSAP(
    () => {
      if (current === null || reducedMotion()) return
      gsap.fromTo('.lb-img', { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.7 })
    },
    { scope: box, dependencies: [current] },
  )

  return (
    <section ref={root} id="galereya" data-title="Galereya" className="relative py-28 md:py-40">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel index="06">Galereya</SectionLabel>
            <Lines className="display mt-8 text-[15vw] md:text-[8.5rem]" lines={['Bizning', <><span className="brand-text">Instagram</span></>]} />
          </div>
          <p className="max-w-xs text-white/60" data-reveal="fade">
            @fitlider_urganch sahifasidan so‘nggi postlar. Kattalashtirish uchun rasm ustiga bosing.
          </p>
        </div>

        {/* Instagram profil sarlavhasi */}
        <div className="mx-auto mt-16 max-w-4xl md:mt-24" data-reveal="fade">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-12">
            <a href={CONTACT.instagramHref} target="_blank" rel="noopener noreferrer" className="story-ring shrink-0" aria-label="Instagram profil">
              <span className="block rounded-full bg-black p-1">
                <img src={BRAND.logo} alt="FIT LEADER logotipi" className="h-28 w-28 rounded-full object-cover md:h-36 md:w-36" />
              </span>
            </a>
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                <h3 className="text-xl font-bold">{IG_PROFILE.handle}</h3>
                <a href={CONTACT.instagramHref} target="_blank" rel="noopener noreferrer" className="brand-grad rounded-lg px-5 py-2 text-xs font-bold transition-transform hover:scale-105">
                  Kuzatish
                </a>
                <a href={CONTACT.phoneHref} className="rounded-lg bg-white/10 px-5 py-2 text-xs font-bold transition-colors hover:bg-white/20">
                  Qo‘ng‘iroq
                </a>
              </div>
              <div className="mt-4 flex justify-center gap-8 text-sm sm:justify-start">
                <span><b>{IG_PROFILE.posts}</b> <span className="text-white/55">post</span></span>
                <span><b>{IG_PROFILE.followers}</b> <span className="text-white/55">kuzatuvchi</span></span>
              </div>
              <p className="mt-4 text-sm font-bold">{IG_PROFILE.name}</p>
              <ul className="mt-1 space-y-0.5 text-sm text-white/75">
                {IG_PROFILE.bio.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          </div>

          {/* Aktual (highlights) */}
          <ul className="mt-10 flex gap-5 overflow-x-auto pb-2 sm:justify-center sm:gap-8">
            {IG_PROFILE.highlights.map((h) => (
              <li key={h.label} className="flex shrink-0 flex-col items-center gap-2">
                <span className="story-ring">
                  <span className="block rounded-full bg-black p-[3px]">
                    <img src={h.image} alt="" loading="lazy" className="h-16 w-16 rounded-full object-cover md:h-20 md:w-20" />
                  </span>
                </span>
                <span className="text-xs font-semibold text-white/80">{h.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Postlar to'ri */}
        <div className="mx-auto mt-10 max-w-4xl border-t border-white/10 pt-4">
          <div className="mb-4 flex justify-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.25em] text-white/80">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="3" width="18" height="18" /><path d="M3 9h18M3 15h18M9 3v18M15 3v18" /></svg>
            Postlar
          </div>
          <div className="grid grid-cols-3 gap-1">
            {GALLERY.map((g, i) => (
              <button
                key={g.id}
                onClick={() => setCurrent(i)}
                className="group relative aspect-[3/4] overflow-hidden bg-graphite"
                data-reveal="img"
                data-from={i % 3 === 0 ? 'left' : i % 3 === 1 ? 'bottom' : 'right'}
                aria-label={`Rasmni kattalashtirish: ${g.alt}`}
              >
                <img src={img(g.id, 800)} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute right-2 top-2">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 drop-shadow" fill="currentColor" aria-hidden><path d="M7 4l13 8-13 8z" /></svg>
                </span>
                <span className="absolute inset-0 flex items-center justify-center gap-2 bg-black/55 text-sm font-bold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-bordo-hi" fill="currentColor" aria-hidden>
                    <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.5 1.2 4.3 2.4.8-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" />
                  </svg>
                  {g.likes}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a href={CONTACT.instagramHref} target="_blank" rel="noopener noreferrer" className="brand-text text-sm font-bold uppercase tracking-[0.2em] hover:underline">
              Instagram’da barchasini ko‘rish →
            </a>
          </div>
        </div>
      </div>

      {current !== null && (
        <div
          ref={box}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Galereya ko‘rinishi"
          onClick={close}
        >
          <img
            key={current}
            src={img(GALLERY[current].id, 2000)}
            alt={GALLERY[current].alt}
            className="lb-img max-h-[82vh] max-w-[92vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute inset-x-0 top-0 container-x flex items-center justify-between py-6">
            <span className="font-display text-xl">
              {String(current + 1).padStart(2, '0')} <span className="text-white/40">/ {String(GALLERY.length).padStart(2, '0')}</span>
            </span>
            <button onClick={close} className="eyebrow !text-white hover:!text-bordo-hi" aria-label="Yopish">
              Yopish ✕
            </button>
          </div>
          <div className="absolute inset-x-0 bottom-0 container-x flex items-center justify-between py-6">
            <button onClick={(e) => { e.stopPropagation(); step(-1) }} className="eyebrow !text-white hover:!text-bordo-hi" aria-label="Oldingi rasm">
              ← Oldingi
            </button>
            <span className="hidden text-sm text-white/60 sm:block">{GALLERY[current].alt}</span>
            <button onClick={(e) => { e.stopPropagation(); step(1) }} className="eyebrow !text-white hover:!text-bordo-hi" aria-label="Keyingi rasm">
              Keyingi →
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
