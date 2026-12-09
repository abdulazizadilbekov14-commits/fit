/**
 * FIT LEADER (Urganch) — sayt ma'lumotlari.
 * Manba: instagram.com/fitlider_urganch (bio, Yangi yil aksiyasi posti, suratlar).
 * Narxlar, kontaktlar, murabbiylar va boshqa matnlarni shu fayldan o'zgartiring.
 */

/** Unsplash ID yoki /ig/... kabi lokal yo'l */
export const img = (id: string, w = 1600) =>
  id.startsWith('/') ? id : `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`

export const BRAND = {
  name: 'FIT LEADER',
  city: 'Urganch',
  logo: '/ig/logo.jpg',
  tagline: 'Urganchdagi premium fitness klub',
}

export const NAV = [
  { id: 'bosh', label: 'Bosh sahifa' },
  { id: 'haqimizda', label: 'Biz haqimizda' },
  { id: 'xizmatlar', label: 'Xizmatlar' },
  { id: 'murabbiylar', label: 'Murabbiylar' },
  { id: 'chempionlar', label: 'Chempionlar' },
  { id: 'azolik', label: "A'zolik" },
  { id: 'galereya', label: 'Galereya' },
  { id: 'aloqa', label: 'Aloqa' },
] as const

export const CONTACT = {
  phone: '+998 70 227 08 80',
  phoneHref: 'tel:+998702270880',
  address: 'Urganch sh., Cola ko‘prigidan tushib, o‘ng tomonda',
  instagram: '@fitlider_urganch',
  instagramHref: 'https://www.instagram.com/fitlider_urganch/',
  /** Ish vaqti Instagram’da ko‘rsatilmagan — haqiqiy vaqtni shu yerga yozing. */
  hours: [
    { days: 'Dushanba — Shanba', time: '07:00 — 23:00' },
    { days: 'Yakshanba', time: '09:00 — 21:00' },
  ],
  mapEmbed: 'https://maps.google.com/maps?q=Urganch&z=13&output=embed',
  mapLink: 'https://maps.google.com/?q=Urganch',
}

/** Bosh ekran fon surati (Unsplash). O‘z suratingizni public/ papkasiga qo‘yib, '/hero.jpg' deb yozing. */
export const HERO_IMG = '1605296867304-46d5465a13f1'

export const HERO_CARDS = [
  { title: 'Shaxsiy', sub: 'trener', image: '/ig/p01.jpg', target: 'murabbiylar' },
  { title: 'Basseyn, sauna', sub: 'va hammom', image: '1530549387789-4c1017266635', target: 'xizmatlar' },
]

export const HERO_VIDEO = {
  image: '/ig/p02.jpg',
  href: 'https://www.instagram.com/fitlider_urganch/reel/DgkX9uRI82W/',
}

export const ABOUT = {
  images: ['1593079831268-3381b0db4a77', '/ig/p05.jpg'],
  stats: [
    { value: 6500, suffix: '+', label: 'Instagram’dagi a’zolar oilasi' },
    { value: 60, suffix: '%', label: 'Gacha Yangi yil chegirmasi' },
    { value: 200, suffix: ' ming', label: 'So‘mdan — oylik narx' },
    { value: 3, suffix: '', label: 'Zona: zal, basseyn, sauna' },
  ],
}

export const SERVICES = [
  {
    title: 'Trenajyor zali',
    text: 'Zamonaviy trenajyorlar va erkin og‘irliklar. Premium muhitda kuchingizni bosqichma-bosqich oshiring.',
    tag: 'Kuch',
    image: '1517836357463-d25dfeac3438',
  },
  {
    title: 'Shaxsiy trener',
    text: 'Professional trenerlar maqsadingizga mos dastur tuzadi va har bir mashg‘ulotda yoningizda bo‘ladi.',
    tag: 'Individual',
    image: '/ig/p01.jpg',
  },
  {
    title: 'Basseyn',
    text: 'Mashg‘ulotdan keyin suzish — tiklanish va chidamlilik uchun eng yaxshi yo‘l.',
    tag: 'Suv',
    image: '1530549387789-4c1017266635',
  },
  {
    title: 'Sauna va hammom',
    text: 'Mushaklarni bo‘shashtirish va to‘liq dam olish uchun issiq zona.',
    tag: 'Tiklanish',
    image: '1583416750470-965b2707b355',
  },
  {
    title: 'Fit Leader bar',
    text: 'Sport ovqatlanishi, protein kokteyllar va issiq qahva — klubning o‘zida.',
    tag: 'Energiya',
    image: '/ig/p07.jpg',
  },
]

/**
 * NARXLAR — Instagram’dagi "Yangi yil — mega skidka" aksiyasi bo‘yicha (dekabr 2026).
 * oldPrice — aksiyagacha bo‘lgan narx. Aksiya tugagach shu yerda o‘zgartiring.
 */
export const PLANS = [
  {
    id: '3oy',
    name: '3 oylik',
    price: '1 000 000',
    oldPrice: '1 500 000',
    perMonth: '333 000',
    period: '3 oy',
    note: 'Boshlash uchun',
    features: ['Trenajyor zaliga kirish', 'Zamonaviy trenajyorlar', 'Professional trenerlar maslahati', 'Premium fitness muhiti'],
    featured: false,
  },
  {
    id: '6oy',
    name: '6 oylik',
    price: '1 500 000',
    oldPrice: '3 000 000',
    perMonth: '250 000',
    period: '6 oy',
    note: 'Natija uchun',
    features: ['Trenajyor zaliga kirish', 'Zamonaviy trenajyorlar', 'Professional trenerlar maslahati', 'Premium fitness muhiti'],
    featured: false,
  },
  {
    id: '12oy',
    name: '12 oylik',
    price: '2 400 000',
    oldPrice: '6 000 000',
    perMonth: '200 000',
    period: '12 oy',
    note: 'Eng foydali',
    features: ['Trenajyor zaliga kirish', 'Zamonaviy trenajyorlar', 'Professional trenerlar maslahati', 'Premium fitness muhiti'],
    featured: true,
  },
]

export const PROMO = {
  title: 'Yangi yil — Fit Leader’da mega skidka — 60% gacha',
  text: 'Har kunlik va VIP abonementlar uchun ham maxsus chegirmalar bor. Aksiya muddati va joylar soni cheklangan.',
}

/**
 * MURABBIYLAR — Instagram’da ism-shariflari ko‘rsatilmagan.
 * Suratlar akkaunt postlaridan olingan; ism, yo‘nalish va tajribani shu yerda to‘ldiring.
 */
export const TRAINERS = [
  { name: 'Farafit (@farafit13)', role: 'Trener · dietolog · pauerlifting', exp: 0, image: '/ig/fara4.jpg', pos: '50% 30%' },
  { name: 'Murabbiy ismi', role: 'Kuch mashg‘ulotlari', exp: 0, image: '/ig/p01.jpg', pos: '50% 0%', zoom: 1.45 },
  { name: 'Murabbiy ismi', role: 'Shaxsiy trener', exp: 0, image: '/ig/p02.jpg', pos: '50% 90%' },
  { name: 'Murabbiy ismi', role: 'Massaj va tiklanish', exp: 0, image: '/ig/p08.jpg', pos: '50% 45%' },
]

/** Instagram postlari (likes — post sahifasidagi ko‘rsatkich, dekabr 2026) */
export const GALLERY = [
  { id: '/ig/p03.jpg', alt: '70% skidka — Yangi yil aksiyasi', likes: '3 748', href: 'https://www.instagram.com/fitlider_urganch/reel/DgVB2nptZKY/' },
  { id: '/ig/p05.jpg', alt: 'Musobaqa g‘oliblari Fit Leader zalida', likes: '937', href: 'https://www.instagram.com/fitlider_urganch/reel/Dfkls7-Bq3T/' },
  { id: '/ig/p09.jpg', alt: 'Zalda mashg‘ulot', likes: '524', href: 'https://www.instagram.com/fitlider_urganch/reel/DcBt4j6NIhE/' },
  { id: '/ig/p06.jpg', alt: 'Yangilik — Fit Leader avtomoyka', likes: '486', href: 'https://www.instagram.com/fitlider_urganch/reel/DfkL4Bxu3KP/' },
  { id: '/ig/p01.jpg', alt: 'Yangi yil — mega skidka', likes: '419', href: 'https://www.instagram.com/fitlider_urganch/reel/DgkX9uRI82W/' },
  { id: '/ig/p02.jpg', alt: 'Yangi yil uchun maxsus taklif', likes: '381', href: 'https://www.instagram.com/fitlider_urganch/reel/DgZ-PWFN-FM/' },
  { id: '/ig/fara4.jpg', alt: 'WRPF Uzbekistan — pauerlifting medali', likes: '—', href: 'https://www.instagram.com/farafit13/reel/Dfw39klN0Cr/' },
  { id: '/ig/p07.jpg', alt: 'Fit Leader bar — issiq qahva', likes: '103', href: 'https://www.instagram.com/fitlider_urganch/reel/DffBGWnuDHO/' },
  { id: '/ig/beko1.jpg', alt: 'Beko Aminov — zalda forma', likes: '—', href: 'https://www.instagram.com/beko.aminov/reel/DgAvcnkKDj_/' },
]

/**
 * CHEMPIONLAR — Fit Leader Instagram’ida (10-noyabr 2026) e’lon qilingan musobaqa g‘oliblari
 * va ularning ochiq Instagram profillaridagi ma’lumotlar.
 */
export const ATHLETES = [
  {
    name: 'Beko Aminov',
    handle: 'beko.aminov',
    href: 'https://www.instagram.com/beko.aminov/',
    sport: 'Bodibilding',
    avatar: '/ig/beko3.jpg',
    avatarPos: '50% 14%',
    cover: '/ig/beko4.jpg',
    followers: '1 640+',
    place: '🥇',
    bio: 'Bodibilder. IFBB professional kartasi egasi va Osiyo kubogining absolyut chempioni. Fit Leader sahnasida 1-o‘rinni egallagan.',
    titles: [
      { icon: '🏆', text: 'IFBB PRO CARD egasi' },
      { icon: '🥇', text: 'IFBB Asian Cup — absolyut chempion' },
      { icon: '🥇', text: 'Fit Leader’dagi musobaqa — 1-o‘rin' },
    ],
    posts: [
      { image: '/ig/beko3.jpg', href: 'https://www.instagram.com/beko.aminov/reel/Dfh4qYFq5IK/', label: 'Sahnada' },
      { image: '/ig/beko1.jpg', href: 'https://www.instagram.com/beko.aminov/reel/DgAvcnkKDj_/', label: 'Zalda forma' },
      { image: '/ig/beko2.jpg', href: 'https://www.instagram.com/beko.aminov/reel/DgNmgM4CZXM/', label: 'Mashg‘ulot' },
    ],
  },
  {
    name: 'Farafit',
    handle: 'farafit13',
    href: 'https://www.instagram.com/farafit13/',
    sport: 'Pauerlifting · Trener',
    avatar: '/ig/fara4.jpg',
    avatarPos: '50% 26%',
    cover: '/ig/fara3.jpg',
    followers: '9 000+',
    place: '🥉',
    bio: 'Trener va dietolog. O‘zbekiston sport ustasi va chempioni. “Senga o‘zgarishga yordam beraman.” Fit Leader sahnasida 3-o‘rin.',
    titles: [
      { icon: '🥇', text: 'O‘zbekiston chempioni — shtanga siqish (jim lyoja)' },
      { icon: '🥇', text: 'O‘zbekiston chempioni — pauerlifting' },
      { icon: '🎖️', text: 'Sport ustasi · WRPF Uzbekistan medali' },
      { icon: '🥉', text: 'Fit Leader’dagi musobaqa — 3-o‘rin' },
    ],
    posts: [
      { image: '/ig/fara4.jpg', href: 'https://www.instagram.com/farafit13/reel/Dfw39klN0Cr/', label: 'WRPF medali' },
      { image: '/ig/fara3.jpg', href: 'https://www.instagram.com/farafit13/', label: 'G‘oliblar kamari' },
      { image: '/ig/fara1.jpg', href: 'https://www.instagram.com/farafit13/reel/DgXnJ4wNiXm/', label: 'Beko bilan' },
    ],
  },
]

/** Fit Leader Instagram sahifasi (instagram uslubidagi galereya uchun) */
export const IG_PROFILE = {
  handle: 'fitlider_urganch',
  name: 'Fit lider | Urganch',
  followers: '6 500+',
  posts: '58',
  bio: ['🏋️ Urganchda Premium Fitness Club', '🏊 Basseyn | Sauna | Hammom', '📍 Cola ko‘pirdan tushganda', '📞 Tel: 70 227 08 80'],
  highlights: [
    { label: 'Manzil', image: '/ig/hl-manzil.jpg' },
    { label: 'Chegirma', image: '/ig/p01.jpg' },
    { label: 'Chempionlar', image: '/ig/beko3.jpg' },
    { label: 'Bar', image: '/ig/p07.jpg' },
    { label: 'Avtomoyka', image: '/ig/p06.jpg' },
  ],
}

export const MARQUEE = ['Kuch', 'Intizom', 'Natija', 'Fit Leader', 'Basseyn', 'Sauna', 'Hammom']
