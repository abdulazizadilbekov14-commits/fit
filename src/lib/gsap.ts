import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP)
gsap.defaults({ ease: 'power3.out' })

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

let busy = false

/**
 * Bo'limga "kino pardasi" o'tishi bilan o'tish (yumshoq sahifa o'tishi).
 */
export function goTo(id: string) {
  const target = document.getElementById(id)
  if (!target || busy) return
  const a = document.getElementById('curtain-a')
  const b = document.getElementById('curtain-b')
  const label = document.getElementById('curtain-label')
  if (history.replaceState) history.replaceState(null, '', `#${id}`)

  if (reducedMotion() || !a || !b) {
    target.scrollIntoView()
    return
  }

  const distance = Math.abs(target.getBoundingClientRect().top)
  if (distance < window.innerHeight * 1.2) {
    gsap.to(window, { duration: 1.1, scrollTo: { y: target, autoKill: true }, ease: 'power3.inOut' })
    return
  }

  busy = true
  if (label) label.textContent = target.dataset.title ?? ''
  const tl = gsap.timeline({ onComplete: () => { busy = false } })
  tl.set([a, b], { yPercent: 100, display: 'block' })
    .set(label, { yPercent: 120, opacity: 1 })
    .to(a, { yPercent: 0, duration: 0.55, ease: 'power4.inOut' })
    .to(b, { yPercent: 0, duration: 0.55, ease: 'power4.inOut' }, '-=0.42')
    .to(label, { yPercent: 0, duration: 0.45, ease: 'power3.out' }, '-=0.15')
    .add(() => {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY, behavior: 'instant' as ScrollBehavior })
      ScrollTrigger.refresh()
    })
    .to(label, { yPercent: -120, duration: 0.4, ease: 'power3.in' }, '+=0.1')
    .to(b, { yPercent: -100, duration: 0.6, ease: 'power4.inOut' }, '-=0.15')
    .to(a, { yPercent: -100, duration: 0.6, ease: 'power4.inOut' }, '-=0.48')
    .set([a, b], { display: 'none' })
}

export { gsap, ScrollTrigger, useGSAP }
