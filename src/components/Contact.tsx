import { useRef, useState, type FormEvent } from 'react'
import { CONTACT } from '../data'
import { useReveal } from '../lib/reveal'
import { formatPhone, phoneValid, submitLead } from '../lib/leads'
import { Arrow, Button, Lines, SectionLabel } from './ui'

export default function Contact() {
  const root = useRef<HTMLElement>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [err, setErr] = useState('')
  useReveal(root)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 2) return setErr('Iltimos, ismingizni kiriting.')
    if (!phoneValid(phone)) return setErr('Telefon raqamini to‘liq kiriting.')
    setErr('')
    setState('sending')
    try {
      await submitLead({ name: name.trim(), phone, message: message.trim(), source: 'aloqa' })
      setState('done')
      setName('')
      setPhone('')
      setMessage('')
    } catch {
      setState('error')
    }
  }

  const info = [
    { label: 'Telefon', value: CONTACT.phone, href: CONTACT.phoneHref },
    { label: 'Manzil', value: CONTACT.address },
    { label: 'Instagram', value: CONTACT.instagram, href: CONTACT.instagramHref, external: true },
  ]

  return (
    <section ref={root} id="aloqa" data-title="Aloqa" className="relative pt-28 md:pt-40">
      <div className="container-x">
        <SectionLabel index="07">Aloqa</SectionLabel>
        <Lines className="display mt-8 text-[15vw] md:text-[10rem]" lines={['Birinchi qadam', <><span className="text-bordo-hi">bugun.</span></>]} />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-10 lg:col-span-5" data-reveal="stagger">
            {info.map((i) => (
              <div key={i.label} className="border-t border-white/15 pt-5">
                <p className="eyebrow">{i.label}</p>
                {i.href ? (
                  <a
                    href={i.href}
                    {...(i.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="mt-3 inline-block text-2xl font-semibold transition-colors hover:text-bordo-hi md:text-3xl"
                  >
                    {i.value}
                  </a>
                ) : (
                  <p className="mt-3 text-xl font-semibold leading-snug md:text-2xl">{i.value}</p>
                )}
              </div>
            ))}
            <div className="border-t border-white/15 pt-5">
              <p className="eyebrow">Ish vaqti</p>
              <ul className="mt-3 space-y-2">
                {CONTACT.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4 text-lg">
                    <span className="text-white/60">{h.days}</span>
                    <span className="font-semibold">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <form onSubmit={submit} noValidate className="relative bg-graphite p-8 md:p-12 lg:col-span-7" data-reveal="fade">
            <h3 className="display text-4xl md:text-5xl">Savolingiz bormi?</h3>
            <p className="mt-3 text-sm text-white/55">Raqamingizni qoldiring — menejerimiz tez orada qo‘ng‘iroq qiladi.</p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <label className="block">
                <span className="eyebrow">Ismingiz</span>
                <input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ismingizni kiriting" autoComplete="name" />
              </label>
              <label className="block">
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
              <label className="block md:col-span-2">
                <span className="eyebrow">Xabar</span>
                <textarea
                  className="field min-h-[110px] resize-none"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Qiziqtirgan savolingizni yozing (ixtiyoriy)"
                />
              </label>
            </div>

            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" disabled={state === 'sending'}>
                {state === 'sending' ? 'Yuborilmoqda…' : <>Biz bilan bog‘lanish <Arrow /></>}
              </Button>
              <p className="text-sm" aria-live="polite">
                {err && <span className="text-red-400">{err}</span>}
                {!err && state === 'done' && <span className="text-white">Rahmat! Tez orada siz bilan bog‘lanamiz.</span>}
                {!err && state === 'error' && <span className="text-red-400">Xatolik yuz berdi. Iltimos, qo‘ng‘iroq qiling.</span>}
              </p>
            </div>
          </form>
        </div>
      </div>

      <div className="relative mt-24 h-[420px] overflow-hidden md:mt-32 md:h-[520px]" data-reveal="img">
        <iframe
          title="FIT LEADER xaritada"
          src={CONTACT.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.9)]"
        />
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_40px_#000]" />
        <a
          href={CONTACT.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-6 left-6 bg-bordo px-5 py-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-black"
        >
          Xaritada ochish
        </a>
      </div>
    </section>
  )
}
