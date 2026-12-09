import { useRef, type ReactNode, type MouseEvent } from 'react'
import { gsap, reducedMotion } from '../lib/gsap'

type BtnProps = {
  children: ReactNode
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'ghost' | 'light'
  className?: string
  type?: 'button' | 'submit'
  external?: boolean
  disabled?: boolean
}

/** Magnit effektli premium tugma */
export function Button({ children, onClick, href, variant = 'primary', className = '', type = 'button', external, disabled }: BtnProps) {
  const ref = useRef<HTMLElement>(null)
  const fill = useRef<HTMLSpanElement>(null)

  const move = (e: MouseEvent) => {
    if (reducedMotion() || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = e.clientX - r.left - r.width / 2
    const y = e.clientY - r.top - r.height / 2
    gsap.to(ref.current, { x: x * 0.25, y: y * 0.35, duration: 0.5, ease: 'power3.out' })
  }
  const enter = (e: MouseEvent) => {
    if (!ref.current || !fill.current) return
    const r = ref.current.getBoundingClientRect()
    gsap.set(fill.current, { left: e.clientX - r.left, top: e.clientY - r.top })
    gsap.to(fill.current, { scale: 1, duration: 0.55, ease: 'power3.out' })
  }
  const leave = () => {
    if (!ref.current || !fill.current) return
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' })
    gsap.to(fill.current, { scale: 0, duration: 0.45, ease: 'power3.inOut' })
  }

  const styles = {
    primary: 'brand-grad text-white border-transparent',
    ghost: 'bg-transparent text-white border-white/30',
    light: 'bg-white text-black border-white',
  }[variant]
  const fillColor = { primary: 'bg-white', ghost: 'bg-white', light: 'bg-bordo' }[variant]
  const hoverText = { primary: 'group-hover:text-black', ghost: 'group-hover:text-black', light: 'group-hover:text-white' }[variant]

  const cls = `group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border px-8 py-4 text-[0.72rem] font-bold uppercase tracking-[0.22em] transition-colors disabled:opacity-50 ${styles} ${className}`
  const inner = (
    <>
      <span
        ref={fill}
        aria-hidden
        className={`pointer-events-none absolute h-[260%] aspect-square -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full ${fillColor}`}
      />
      <span className={`relative z-10 flex items-center gap-3 transition-colors duration-300 ${hoverText}`}>{children}</span>
    </>
  )
  const handlers = { onMouseMove: move, onMouseEnter: enter, onMouseLeave: leave }

  if (href)
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={cls}
        {...handlers}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    )
  return (
    <button ref={ref as React.RefObject<HTMLButtonElement>} type={type} className={cls} onClick={onClick} disabled={disabled} {...handlers}>
      {inner}
    </button>
  )
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg className={`h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 ${className}`} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

/** Qatorlab chiqadigan sarlavha */
export function Lines({ lines, className = '', as: Tag = 'h2' }: { lines: ReactNode[]; className?: string; as?: 'h1' | 'h2' | 'h3' | 'p' }) {
  return (
    <Tag className={className} data-reveal="lines">
      {lines.map((l, i) => (
        <span key={i} className="line-mask">
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  )
}

export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4" data-reveal="fade">
      <span className="font-display text-sm text-bordo-hi">{index}</span>
      <span className="h-px w-10 bg-white/25" />
      <span className="eyebrow">{children}</span>
    </div>
  )
}
