export type Lead = {
  name: string
  phone: string
  plan?: string
  message?: string
  source: 'azolik' | 'aloqa'
}

/**
 * Arizani yuboradi. Hozircha brauzerda saqlanadi.
 * Haqiqiy server yoki Telegram botga ulash uchun VITE_LEADS_ENDPOINT o'zgaruvchisini
 * (.env faylida) POST qabul qiladigan manzilga sozlang.
 */
export async function submitLead(lead: Lead): Promise<void> {
  const endpoint = import.meta.env.VITE_LEADS_ENDPOINT as string | undefined
  const payload = { ...lead, createdAt: new Date().toISOString() }

  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) throw new Error('Yuborishda xatolik')
    return
  }

  await new Promise((r) => setTimeout(r, 700))
  const list = JSON.parse(localStorage.getItem('medved-leads') ?? '[]') as unknown[]
  list.push(payload)
  localStorage.setItem('medved-leads', JSON.stringify(list))
}

/** O'zbekiston raqamini formatlash: +998 90 123 45 67 */
export function formatPhone(v: string) {
  let d = v.replace(/\D/g, '')
  if ('998'.startsWith(d)) return d ? '+' + d : ''
  if (!d.startsWith('998')) d = '998' + d
  d = d.slice(0, 12)
  const p = [d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)].filter(Boolean)
  return '+' + p.join(' ')
}

export const phoneValid = (v: string) => v.replace(/\D/g, '').length === 12
