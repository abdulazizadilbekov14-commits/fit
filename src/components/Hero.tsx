import { useRef } from 'react'
import { HERO_CARDS, HERO_IMG, HERO_VIDEO, img } from '../data'
import { gsap, goTo, useGSAP, reducedMotion } from '../lib/gsap'

const STATS = [
  { value: '6 500+', label: 'A’zolar oilasi' },
  { value: '60%', label: 'Gacha chegirma' },
  { value: '200K', label: 'So‘mdan oyiga' },
]

function Chars({ text, className }: { text: string; className?: string }) {
  return (
    <span className="line-mask">
      <span className="flex">
        {text.split('').map((c, i) => (
          <span key={i} className={`h-char inline-block ${className ?? ''}`}>
            {c}
          </span>
        ))}
      </span>
    </span>
  )
}

export default function Hero({ ready, onSignup }: { ready: boolean; onSignup: () => void }) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ready || reducedMotion()) return
      const tl = gsap.timeline()
      tl.fromTo('.h-bg', { scale: 1.2 }, { scale: 1.05, duration: 2.4, ease: 'expo.out' })
        .from('.h-char', { yPercent: 105, duration: 1.1, stagger: 0.04, ease: 'power4.out' }, 0.1)
        .from('.h-ghost', { xPercent: 12, opacity: 0, duration: 1.6, stagger: 0.12, ease: 'expo.out' }, 0.3)
        .from('.h-fade', { opacity: 0, y: 24, duration: 0.9, stagger: 0.07 }, 0.7)
        .from('.h-card', { x: 60, opacity: 0, duration: 1, stagger: 0.1, ease: 'power4.out' }, 0.9)
        .from('.h-bar', { scaleY: 0, duration: 0.8, ease: 'expo.out' }, 0.8)

      gsap.to('.h-bg', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.h-ghost-wrap', {
        xPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.h-content', {
        yPercent: -12,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'center center', end: 'bottom top', scrub: true },
      })
    },
    { scope: root, dependencies: [ready] },
  )

  return (
    <section
      ref={root}
      id="bosh"
      data-title="Bosh sahifa"
      className="grain relative min-h-[100svh] overflow-hidden bg-black"
    >
      {/* Fon */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={img(HERO_IMG, 1920)}
          srcSet={HERO_IMG.startsWith('/') ? undefined : `${img(HERO_IMG, 900)} 900w, ${img(HERO_IMG, 1400)} 1400w, ${img(HERO_IMG, 1920)} 1920w`}
          sizes="100vw"
          alt="FIT LEADER zalida kuch mashg‘uloti"
          fetchPriority="high"
          className="h-bg h-full w-full scale-[1.05] object-cover object-[62%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/10 max-md:via-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
        {/* Qizil neon aksentlar */}
        <div className="absolute -right-32 top-1/4 h-[60vh] w-[40vw] rounded-full bg-bordo/30 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-48 w-[50vw] rounded-full bg-bordo/25 blur-[100px]" />
        <div className="absolute right-[18%] top-0 hidden h-full w-[3px] bg-gradient-to-b from-transparent via-bordo-hi/70 to-transparent blur-[1px] lg:block" />
        <div className="absolute right-[34%] top-[8%] hidden h-[45%] w-[2px] bg-gradient-to-b from-transparent via-bordo-hi/50 to-transparent lg:block" />
      </div>

      {/* Fondagi "shaffof" katta yozuv */}
      <div className="h-ghost-wrap pointer-events-none absolute right-[7%] top-[26%] hidden select-none text-right lg:block" aria-hidden>
        <p className="h-ghost display text-[9.5vw] leading-[0.85] text-white/[0.13] xl:text-[10rem]">YANGI</p>
        <p className="h-ghost display text-[9.5vw] leading-[0.85] text-white/[0.13] xl:text-[10rem]">O‘ZING</p>
      </div>

      <div className="h-content relative z-10 container-x flex min-h-[100svh] flex-col justify-between pb-8 pt-32 md:pt-36">
        <div className="grid flex-1 items-center gap-10 lg:grid-cols-12">
          {/* Chap ustun */}
          <div className="lg:col-span-7">
            <p className="h-fade eyebrow !tracking-[0.4em] !text-white/70">Oddiy sport zali emas</p>

            <h1 className="display mt-5 text-[23vw] leading-[0.84] sm:text-[17vw] lg:text-[10.5rem] xl:text-[12rem]" aria-label="Kuchli bo‘l">
              <Chars text="KUCHLI" className="bg-gradient-to-b from-white via-white to-white/55 bg-clip-text text-transparent" />
              <Chars text="BO‘L" className="brand-text drop-shadow-[0_0_40px_rgba(236,68,32,0.35)]" />
            </h1>

            <div className="mt-8 flex gap-5">
              <span className="h-bar w-[3px] origin-top bg-bordo-hi" />
              <div className="h-fade space-y-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-white/75">
                <p>Kuch. Intizom. Natija.</p>
                <p>Basseyn · Sauna · Hammom</p>
                <p className="text-white/45">Har bir mashg‘ulot yangi imkoniyat</p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <button onClick={onSignup} className="h-fade group flex items-center gap-5">
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur transition-colors duration-500 group-hover:border-bordo group-hover:bg-bordo">
                  <svg viewBox="0 0 16 16" className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1" fill="none" aria-hidden>
                    <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                  <span className="absolute inset-0 animate-ping rounded-full border border-bordo-hi/40 [animation-duration:2.4s]" />
                </span>
                <span className="text-[0.72rem] font-bold uppercase tracking-[0.25em]">Mashg‘ulotni boshlash</span>
              </button>
              <button
                onClick={() => goTo('haqimizda')}
                className="h-fade text-[0.68rem] font-semibold uppercase tracking-[0.25em] text-white/55 underline-offset-8 transition-colors hover:text-white hover:underline"
              >
                Klub bilan tanishish
              </button>
            </div>
          </div>

          {/* O'ng ustun: kartalar */}
          <div className="hidden flex-col items-end gap-3 self-end pb-6 lg:col-span-5 lg:flex">
            {HERO_CARDS.map((c) => (
              <button
                key={c.title}
                onClick={() => goTo(c.target)}
                className="h-card group flex w-[300px] items-center gap-4 rounded-2xl border border-white/12 bg-black/45 p-2.5 pr-4 text-left backdrop-blur-md transition-colors duration-500 hover:border-bordo-hi/60 hover:bg-black/65"
              >
                <span className="h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                  <img src={img(c.image, 300)} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </span>
                <span className="flex-1 leading-tight">
                  <span className="block text-[0.62rem] uppercase tracking-[0.25em] text-white/55">{c.title}</span>
                  <span className="mt-1 block text-sm font-bold uppercase tracking-[0.12em]">{c.sub}</span>
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-bordo group-hover:bg-bordo">
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden>
                    <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Pastki qator */}
        <div className="mt-12 flex flex-wrap items-end justify-between gap-8 border-t border-white/10 pt-6">
          <dl className="h-fade flex gap-8 sm:gap-12">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-sans text-2xl font-bold tracking-tight sm:text-3xl">{s.value}</dd>
                <dd className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/45">{s.label}</dd>
              </div>
            ))}
          </dl>

          <a
            href={HERO_VIDEO.href}
            target="_blank"
            rel="noopener noreferrer"
            className="h-card group hidden items-center gap-4 md:flex"
          >
            <span className="relative h-16 w-28 overflow-hidden rounded-xl border border-white/10">
              <img src={HERO_VIDEO.image} alt="" className="h-full w-full object-cover object-[50%_60%] opacity-80 transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bordo transition-transform group-hover:scale-110">
                  <svg viewBox="0 0 16 16" className="ml-0.5 h-3 w-3" fill="currentColor" aria-hidden>
                    <path d="M3 2l11 6-11 6z" />
                  </svg>
                </span>
              </span>
            </span>
            <span className="text-[0.65rem] font-bold uppercase leading-relaxed tracking-[0.2em]">
              Klub haqida
              <br />
              video
              <span className="block font-semibold text-white/45">Instagram</span>
            </span>
          </a>
        </div>
      </div>

      {/* Vertikal scroll ko'rsatkichi */}
      <button
        onClick={() => goTo('haqimizda')}
        className="h-fade absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
        aria-label="Pastga aylantirish"
      >
        <span className="vertical text-[0.55rem] font-semibold uppercase tracking-[0.4em] text-white/45">Pastga</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white" />
        </span>
        <span className="h-16 w-px bg-white/20" />
      </button>
    </section>
  )
}
