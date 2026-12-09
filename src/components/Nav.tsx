import { useEffect, useRef, useState } from 'react'
import { NAV, CONTACT, BRAND } from '../data'
import { gsap, goTo, ScrollTrigger, useGSAP } from '../lib/gsap'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <img src={BRAND.logo} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
      <span className="flex flex-col leading-none">
        <span className="display whitespace-nowrap text-[1.35rem] tracking-wide">
          <span className="text-bordo-hi">FIT</span> LEADER
        </span>
        <span className="mt-1 whitespace-nowrap text-[0.5rem] font-semibold uppercase tracking-[0.42em] text-white/50">Fitness club · {BRAND.city}</span>
      </span>
    </span>
  )
}

export default function Nav({ onSignup }: { onSignup: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('bosh')
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Faol bo'limni kuzatish
  useEffect(() => {
    const id = window.setTimeout(() => {
      NAV.forEach(({ id }) => {
        const el = document.getElementById(id)
        if (!el) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => self.isActive && setActive(id),
        })
      })
    }, 100)
    return () => window.clearTimeout(id)
  }, [])

  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(menu.current, { display: 'flex' })
        .fromTo(menu.current, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power4.inOut' })
        .from('.mm-link > span', { yPercent: 110, duration: 0.7, stagger: 0.05, ease: 'power4.out' }, '-=0.25')
        .from('.mm-meta', { opacity: 0, y: 20, duration: 0.5 }, '-=0.4')
    },
    { scope: menu },
  )

  useEffect(() => {
    if (!tl.current) return
    if (open) {
      tl.current.timeScale(1).play()
      document.documentElement.style.overflow = 'hidden'
    } else {
      tl.current.timeScale(1.6).reverse()
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const go = (id: string) => {
    if (open) {
      setOpen(false)
      window.setTimeout(() => goTo(id), 450)
    } else goTo(id)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${
          scrolled ? 'border-b border-white/10 bg-black/80 py-3 backdrop-blur-xl' : 'py-6'
        }`}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <a href="#bosh" onClick={(e) => { e.preventDefault(); go('bosh') }} aria-label="FIT LEADER — bosh sahifa">
            <Logo />
          </a>

          <nav aria-label="Asosiy menyu" className="hidden xl:block">
            <ul className="flex items-center gap-6 2xl:gap-9">
              {NAV.filter((n) => n.id !== 'bosh').map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => { e.preventDefault(); go(n.id) }}
                    className={`group relative whitespace-nowrap py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-colors ${
                      active === n.id ? 'text-white' : 'text-white/55 hover:text-white'
                    }`}
                  >
                    {n.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-[2px] w-full origin-left bg-bordo-hi transition-transform duration-500 ${
                        active === n.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <button onClick={onSignup} className="group hidden items-center gap-3 whitespace-nowrap text-[0.68rem] font-bold uppercase tracking-[0.2em] sm:flex">
              A'zo bo‘lish
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition-colors group-hover:border-bordo group-hover:bg-bordo">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" aria-hidden>
                  <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
            </button>
            <span className="hidden h-6 w-px bg-white/15 sm:block" />
            <a
              href={CONTACT.phoneHref}
              aria-label={`Qo‘ng‘iroq qilish: ${CONTACT.phone}`}
              className="hidden h-11 w-11 items-center justify-center rounded-full brand-grad shadow-[0_0_30px_rgba(236,68,32,0.45)] transition-transform hover:scale-110 lg:flex"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
              </svg>
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              className={`relative z-[70] flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full transition-colors xl:hidden ${open ? 'bg-black' : 'brand-grad'}`}
              aria-label={open ? 'Menyuni yopish' : 'Menyuni ochish'}
              aria-expanded={open}
            >
              <span className={`h-[2px] w-5 bg-white transition-transform duration-300 ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
              <span className={`h-[2px] w-5 bg-white transition-transform duration-300 ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      <div ref={menu} className="fixed inset-0 z-[55] hidden flex-col justify-between bg-bordo px-6 pb-10 pt-28 xl:hidden">
        <ul className="space-y-1">
          {NAV.map((n, i) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={(e) => { e.preventDefault(); go(n.id) }}
                className="mm-link line-mask display text-[11vw] sm:text-6xl"
              >
                <span className="flex items-baseline gap-4">
                  <small className="font-sans text-xs font-semibold text-white/50">0{i + 1}</small>
                  {n.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mm-meta flex flex-wrap items-end justify-between gap-4 text-sm">
          <a href={CONTACT.phoneHref} className="font-semibold">{CONTACT.phone}</a>
          <a href={CONTACT.instagramHref} target="_blank" rel="noopener noreferrer" className="text-white/70">Instagram {CONTACT.instagram}</a>
        </div>
      </div>
    </>
  )
}
