import type { RefObject } from 'react'
import { gsap, ScrollTrigger, useGSAP, reducedMotion } from './gsap'

/**
 * Bo'lim ichidagi elementlarga data-atributlar orqali scroll animatsiyalarini ulaydi:
 *  data-reveal="lines"  — matn qatorlari ketma-ket pastdan chiqadi (.line-mask > span)
 *  data-reveal="fade"   — yumshoq paydo bo'lish
 *  data-reveal="stagger"— ichidagi bolalar ketma-ket paydo bo'ladi
 *  data-reveal="img"    — rasm pardadan ochiladi (clip-path) + ichki rasm zoom-out
 *  data-parallax="0.2"  — parallax siljish
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      if (reducedMotion()) return

      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        gsap.from(el.querySelectorAll('.line-mask > span'), {
          yPercent: 115,
          rotate: 2,
          duration: 1.1,
          stagger: 0.09,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1,
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
        gsap.from(el.children, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal="img"]').forEach((el) => {
        const from = el.dataset.from ?? 'bottom'
        const clip =
          from === 'left'
            ? 'inset(0% 100% 0% 0%)'
            : from === 'right'
              ? 'inset(0% 0% 0% 100%)'
              : 'inset(100% 0% 0% 0%)'
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%' } })
        tl.fromTo(el, { clipPath: clip }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' })
        const inner = el.querySelector('img')
        if (inner) tl.from(inner, { scale: 1.35, duration: 1.8, ease: 'expo.out' }, 0.15)
      })

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amt = Number(el.dataset.parallax) || 0.15
        gsap.fromTo(
          el,
          { yPercent: -amt * 100 },
          {
            yPercent: amt * 100,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })

      ScrollTrigger.refresh()
    },
    { scope },
  )
}
