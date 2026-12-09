import { useRef } from 'react'
import { gsap, useGSAP, reducedMotion } from '../lib/gsap'

type Ornament =
  | { kind: 'ball'; left: string; len: number; size: number; color: [string, string]; mobile?: boolean }
  | { kind: 'star'; left: string; len: number; size: number; mobile?: boolean }
  | { kind: 'plate'; left: string; len: number; mobile?: boolean }

const ORNAMENTS: Ornament[] = [
  { kind: 'ball', left: '3%', len: 70, size: 34, color: ['#ff7a2f', '#9a1a08'], mobile: true },
  { kind: 'star', left: '10%', len: 150, size: 34 },
  { kind: 'ball', left: '17%', len: 40, size: 26, color: ['#f5c66b', '#8a5a12'] },
  { kind: 'ball', left: '25%', len: 190, size: 40, color: ['#ec4420', '#6e0a0e'], mobile: true },
  { kind: 'ball', left: '35%', len: 90, size: 22, color: ['#ffffff', '#8c8c8c'] },
  { kind: 'plate', left: '50%', len: 60, mobile: true },
  { kind: 'ball', left: '64%', len: 110, size: 24, color: ['#f5c66b', '#8a5a12'] },
  { kind: 'ball', left: '73%', len: 200, size: 42, color: ['#ec4420', '#6e0a0e'], mobile: true },
  { kind: 'star', left: '82%', len: 60, size: 28 },
  { kind: 'ball', left: '90%', len: 140, size: 30, color: ['#ff7a2f', '#9a1a08'] },
  { kind: 'ball', left: '97%', len: 50, size: 24, color: ['#ffffff', '#8c8c8c'], mobile: true },
]

const LIGHTS = [
  [100, 62], [84, 80], [116, 84], [70, 112], [100, 104], [128, 116], [60, 150], [86, 142], [114, 152], [142, 146],
  [50, 190], [76, 184], [104, 196], [130, 186], [154, 196],
]

function Star({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="drop-shadow-[0_0_12px_rgba(245,198,107,0.9)]" aria-hidden>
      <path d="M12 1.5l3 6.9 7.5.7-5.7 5 1.7 7.4L12 17.6 5.5 21.5l1.7-7.4-5.7-5 7.5-.7z" fill="url(#ny-gold)" />
    </svg>
  )
}

/** Yangi yil archasi (SVG) — chiroqlari miltillaydi */
export function Tree({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 260" className={className} aria-hidden>

      <rect x="90" y="222" width="20" height="26" rx="3" fill="#3b2216" />
      <path d="M100 30 L150 110 L128 110 L170 170 L142 170 L186 228 L14 228 L58 170 L30 170 L72 110 L50 110 Z" fill="url(#ny-tree)" />
      <path d="M100 30 L150 110 L128 110 L170 170 L142 170 L186 228 L100 228 Z" fill="#000" opacity=".18" />
      {/* Gulchambar */}
      <path d="M66 104 Q100 124 134 100 M48 162 Q100 186 152 158 M30 220 Q100 246 172 216" fill="none" stroke="url(#ny-gold)" strokeWidth="2.2" strokeLinecap="round" opacity=".9" />
      {LIGHTS.map(([x, y], i) => (
        <g key={i} className="tree-light">
          <circle cx={x} cy={y} r="9" fill="url(#ny-light)" />
          <circle cx={x} cy={y} r="2.6" fill={i % 3 === 0 ? '#ffd28a' : i % 3 === 1 ? '#ff6a3d' : '#ffffff'} />
        </g>
      ))}
      <g className="tree-star" style={{ transformOrigin: '100px 26px' }}>
        <circle cx="100" cy="26" r="22" fill="url(#ny-light)" opacity=".8" />
        <path d="M100 8l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="url(#ny-gold)" />
      </g>
    </svg>
  )
}

export default function NewYearDecor() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      const host = root.current?.parentElement

      // Osilib turgan bezaklar: tushish + tebranish
      gsap.utils.toArray<HTMLElement>('.ny-orn').forEach((el, i) => {
        gsap.from(el, {
          yPercent: -120,
          duration: 1.6,
          ease: 'elastic.out(1, 0.45)',
          delay: i * 0.06,
          scrollTrigger: { trigger: host, start: 'top 80%' },
        })
        const a = gsap.utils.random(3, 7)
        gsap.fromTo(
          el,
          { rotation: -a },
          { rotation: a, duration: gsap.utils.random(1.8, 3.2), ease: 'sine.inOut', repeat: -1, yoyo: true, delay: gsap.utils.random(0, 1.5) },
        )
      })

      // Archa chiroqlari miltillashi
      gsap.utils.toArray<SVGGElement>('.tree-light').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.25 },
          { opacity: 1, duration: gsap.utils.random(0.5, 1.4), ease: 'sine.inOut', repeat: -1, yoyo: true, delay: gsap.utils.random(0, 2) },
        )
      })
      gsap.to('.tree-star', { scale: 1.15, rotation: 8, duration: 1.6, ease: 'sine.inOut', repeat: -1, yoyo: true })
      gsap.from('.ny-tree', {
        y: 80,
        opacity: 0,
        scale: 0.85,
        duration: 1.4,
        ease: 'power4.out',
        scrollTrigger: { trigger: host, start: 'top 70%' },
      })

      // Qor yog'ishi
      const h = host?.offsetHeight ?? 1500
      gsap.utils.toArray<HTMLElement>('.ny-snow').forEach((el) => {
        gsap.set(el, { y: gsap.utils.random(-h, 0) })
        gsap.to(el, { y: h + 40, duration: gsap.utils.random(10, 22), ease: 'none', repeat: -1, delay: gsap.utils.random(0, 6) })
        gsap.to(el, { x: gsap.utils.random(-30, 30), duration: gsap.utils.random(2, 4), ease: 'sine.inOut', repeat: -1, yoyo: true })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <svg width="0" height="0" className="absolute">
      <defs>
        <linearGradient id="ny-tree" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d6b4f" />
          <stop offset="1" stopColor="#0a2a1f" />
        </linearGradient>
        <linearGradient id="ny-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1c1" />
          <stop offset=".5" stopColor="#f5c66b" />
          <stop offset="1" stopColor="#b9801f" />
        </linearGradient>
        <radialGradient id="ny-light">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".35" stopColor="#ffb36b" />
          <stop offset="1" stopColor="#ec4420" stopOpacity="0" />
        </radialGradient>
      </defs>
      </svg>
      {/* Qor */}
      {Array.from({ length: 40 }, (_, i) => (
        <span
          key={i}
          className="ny-snow absolute top-0 rounded-full bg-white"
          style={{ left: `${(i * 47) % 100}%`, width: 2 + (i % 4), height: 2 + (i % 4), opacity: 0.25 + (i % 5) * 0.12 }}
        />
      ))}

      {/* Yuqoridan osilib turgan bezaklar */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      {ORNAMENTS.map((o, i) => (
        <div
          key={i}
          className={`ny-orn absolute top-0 flex -translate-x-1/2 flex-col items-center ${o.mobile ? '' : 'max-md:hidden'}`}
          style={{ left: o.left, transformOrigin: '50% 0%' }}
        >
          <span className="w-px bg-gradient-to-b from-white/10 to-white/60" style={{ height: o.len }} />
          {o.kind === 'ball' && (
            <>
              <span className="-mb-0.5 h-2 w-3 rounded-sm bg-gradient-to-b from-[#fff1c1] to-[#b9801f]" />
              <span
                className="rounded-full"
                style={{
                  width: o.size,
                  height: o.size,
                  background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,.85) 0, ${o.color[0]} 22%, ${o.color[1]} 85%)`,
                  boxShadow: `0 0 ${o.size}px ${o.color[0]}66`,
                }}
              />
            </>
          )}
          {o.kind === 'star' && <Star size={o.size} />}
          {o.kind === 'plate' && (
            <span className="brand-grad -mt-px rounded-lg px-4 py-2 font-display text-2xl tracking-wider shadow-[0_0_40px_rgba(236,68,32,0.6)] ring-1 ring-white/20">
              2027
            </span>
          )}
        </div>
      ))}

      {/* Archalar */}
      <div className="ny-tree absolute right-[2%] top-[120px] hidden w-[200px] lg:block xl:right-[5%] xl:w-[240px]">
        <Tree className="h-auto w-full drop-shadow-[0_0_40px_rgba(236,68,32,0.25)]" />
      </div>
      <div className="ny-tree absolute left-[2%] top-[220px] hidden w-[130px] opacity-80 lg:block xl:left-[5%] xl:w-[150px]">
        <Tree className="h-auto w-full" />
      </div>
    </div>
  )
}
