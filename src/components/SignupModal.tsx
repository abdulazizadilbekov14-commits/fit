import { useEffect, useRef, useState, type FormEvent } from 'react'
import { PLANS } from '../data'
import { gsap, useGSAP, reducedMotion } from '../lib/gsap'
import { formatPhone, phoneValid, submitLead } from '../lib/leads'
import { Arrow, Button } from './ui'

export default function SignupModal({ open, plan, onClose }: { open: boolean; plan?: string; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const first = useRef<HTMLInputElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [selected, setSelected] = useState(PLANS[1].id)
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [err, setErr] = useState('')

  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: 'power4.inOut' } })
        .set(root.current, { display: 'flex' })
        .fromTo('.sm-backdrop', { opacity: 0 }, { opacity: 1, duration: 0.4 })
        .fromTo('.sm-panel', { xPercent: 100 }, { xPercent: 0, duration: reducedMotion() ? 0.01 : 0.8 }, 0)
        .from('.sm-item', { y: 30, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'power3.out' }, '-=0.35')
    },
    { scope: root },
  )

  useEffect(() => {
    if (!tl.current) return
    if (open) {
      if (plan) setSelected(plan)
      setState('idle')
      setErr('')
      tl.current.timeScale(1).play()
      document.documentElement.style.overflow = 'hidden'
      window.setTimeout(() => first.current?.focus(), 700)
    } else {
      tl.current.timeScale(1.8).reverse()
      document.documentElement.style.overflow = ''
    }
  }, [open, plan])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && open && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 2) return setErr('Iltimos, ismingizni kiriting.')
    if (!phoneValid(phone)) return setErr('Telefon raqamini to‘liq kiriting.')
    setErr('')
    setState('sending')
    try {
      await submitLead({ name: name.trim(), phone, plan: selected, source: 'azolik' })
      setState('done')
      setName('')
      setPhone('')
    } catch {
      setState('error')
    }
  }

  const chosen = PLANS.find((p) => p.id === selected)

  return (
    <div ref={root} className="fixed inset-0 z-[85] hidden justify-end" role="dialog" aria-modal="true" aria-label="A'zo bo‘lish arizasi" aria-hidden={!open}>
      <div className="sm-backdrop absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="sm-panel relative flex h-full w-full max-w-xl flex-col overflow-y-auto bg-coal">
        <div className="h-1.5 w-full bg-bordo" />
        <div className="flex flex-1 flex-col p-8 md:p-12">
          <div className="sm-item flex items-center justify-between">
            <span className="eyebrow">FIT LEADER · A'zolik</span>
            <button onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-bordo hover:bg-bordo" aria-label="Yopish">
              ✕
            </button>
          </div>

          {state === 'done' ? (
            <div className="flex flex-1 flex-col justify-center">
              <p className="display text-7xl text-bordo-hi">Rahmat!</p>
              <p className="mt-6 text-lg text-white/75">
                Arizangiz qabul qilindi. Menejerimiz tez orada siz bilan bog‘lanib, birinchi mashg‘ulot vaqtini kelishib oladi.
              </p>
              <div className="mt-10">
                <Button variant="ghost" onClick={onClose}>Yopish</Button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-10 flex flex-1 flex-col">
              <h2 className="sm-item display text-6xl md:text-7xl">
                Mashg‘ulotni <span className="text-bordo-hi">boshlang</span>
              </h2>
              <p className="sm-item mt-4 text-white/60">Ma’lumotlaringizni qoldiring — birinchi tashrif va konsultatsiya bepul.</p>

              <fieldset className="sm-item mt-10">
                <legend className="eyebrow mb-4">Tarifni tanlang</legend>
                <div className="grid grid-cols-3 gap-2">
                  {PLANS.map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setSelected(p.id)}
                      aria-pressed={selected === p.id}
                      className={`border px-3 py-4 text-left transition-colors ${
                        selected === p.id ? 'border-bordo bg-bordo' : 'border-white/15 hover:border-white/40'
                      }`}
                    >
                      <span className="block font-display text-xl">{p.name}</span>
                      <span className="mt-1 block text-[0.65rem] uppercase tracking-[0.15em] text-white/60">{p.period}</span>
                    </button>
                  ))}
                </div>
                {chosen && (
                  <p className="mt-3 text-sm text-white/55">
                    Narx: <span className="font-semibold text-white">{chosen.price} so‘m</span> · {chosen.period}
                  </p>
                )}
              </fieldset>

              <label className="sm-item mt-8 block">
                <span className="eyebrow">Ismingiz</span>
                <input ref={first} className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ismingizni kiriting" autoComplete="name" />
              </label>
              <label className="sm-item mt-6 block">
                <span className="eyebrow">Telefon raqami</span>
                <input
                  className="field"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value ? formatPhone(e.target.value) : '')}
                  placeholder="+998 __ ___ __ __"
                  inputMode="tel"
                  autoComplete="tel"
                />
              </label>

              <p className="mt-4 min-h-[1.25rem] text-sm" aria-live="polite">
                {err && <span className="text-red-400">{err}</span>}
                {!err && state === 'error' && <span className="text-red-400">Xatolik yuz berdi. Qaytadan urinib ko‘ring.</span>}
              </p>

              <div className="sm-item mt-auto pt-8">
                <Button type="submit" className="w-full" disabled={state === 'sending'}>
                  {state === 'sending' ? 'Yuborilmoqda…' : <>Arizani yuborish <Arrow /></>}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
