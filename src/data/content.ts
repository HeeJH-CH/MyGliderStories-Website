import { asset } from '../lib/asset'

export const BRAND = {
  name: 'MyGliderStories',
  short: 'GliderStories',
  whatsapp: '60189158422',
  whatsappDisplay: '018-915 8422',
  instagram: 'https://www.instagram.com/mygliderstories',
  instagramHandle: '@mygliderstories',
  followers: '2,029',
  hours: 'Daily · 10am – 9pm, by appointment',
  location: 'Taman Klang Utama, Klang · Appointment only',
  address: '48, Jalan Sungai Keramat 40, Taman Klang Utama, 42100 Klang, Selangor',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mygliderstories+Klang',
} as const

export const waLink = (message: string) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`

export type Service = {
  id: string
  name: string
  tagline: string
  description: string
  price: string
  unit: string
  duration: string
  includes: string[]
  image: string
  imageAlt: string
  tone: 'amber' | 'mint' | 'rose'
}

export const services: Service[] = [
  {
    id: 'grooming',
    name: 'Nail cutting',
    tagline: 'Tiny nails, gentle hands',
    description:
      'Gliders grow sharp little nails that snag on fleece and scratch skin. We trim and check every paw in a calm, low-light setup — no sedation, no scruffing, no rush.',
    price: 'RM 15',
    unit: 'per glider',
    duration: '15 – 20 min',
    includes: [
      'Nail trim on every paw',
      'Paw, skin and fur check',
      'Weight log kept for every visit',
      'A written care note after the session',
    ],
    image: asset('/images/nails-trim.jpg'),
    imageAlt:
      'A keeper holding a glider’s back paw steady with small clippers while it lies in its fleece pouch',
    tone: 'rose',
  },
  {
    id: 'main-food',
    name: 'Frozen main food',
    tagline: 'Fruit, vegetable and chicken',
    description:
      'The everyday food we feed our own seven gliders: fruit, vegetable and chicken blended, set into a tray and frozen. Thaw one cube per glider at dusk — balanced and portioned, nothing artificial.',
    price: 'RM 32',
    unit: 'per 500 g tub',
    duration: 'Frozen, ready today',
    includes: [
      '24 nutrient cubes per tub',
      'Fruit, vegetable and chicken, blended smooth',
      'Calcium and phosphorus already balanced',
      'Free portion guide with every first order',
    ],
    image: asset('/images/food-cubes.jpg'),
    imageAlt:
      'Orange nutrient cubes frozen in the studio’s pink portion tray, ready for the freezer',
    tone: 'amber',
  },
  {
    id: 'meatballs',
    name: 'Chicken meatballs',
    tagline: 'Boiled in plain water',
    description:
      'Chicken mince rolled by hand and boiled in plain water, then frozen. The review favourite for fussy eaters — serve one or two alongside their cubes at dusk.',
    price: 'RM 24',
    unit: 'per 150 g pack',
    duration: 'Frozen, ready today',
    includes: [
      'Hand-rolled chicken mince, nothing added',
      'Boiled in plain water, then frozen',
      'One or two per glider alongside their cubes',
      'Local pickup or delivery on request',
    ],
    image: asset('/images/food-meatballs.jpg'),
    imageAlt: 'A pot of pale chicken meatballs just boiled in plain water',
    tone: 'mint',
  },
  {
    id: 'hotel',
    name: 'Hotel & boarding',
    tagline: 'A soft landing while you travel',
    description:
      'A quiet, air-conditioned room with nightly playtime, fresh food and a photo update every evening. They stay in their own cage with their own pouch, so the routine — and the smell of home — stays intact.',
    price: 'RM 18',
    unit: 'per glider / night',
    duration: '2-night minimum',
    includes: [
      'Their own cage in a private room, checked twice daily',
      'Fresh food served at their active hours',
      'Nightly photo and video update on WhatsApp',
      'Medication and feeding routines followed',
    ],
    image: asset('/images/glider-pouch.jpg'),
    imageAlt: 'A sugar glider curled in its yellow fleece pouch inside its own cage',
    tone: 'rose',
  },
]

export type Product = {
  id: string
  name: string
  category: 'Staple' | 'Treats'
  price: number
  size: string
  blurb: string
  image: string
  badge?: string
}

export const products: Product[] = [
  {
    id: 'main-food-cubes',
    name: 'Frozen Main Food',
    category: 'Staple',
    price: 32,
    size: '500 g tub · 24 cubes',
    blurb:
      'Our everyday staple: fruit, vegetable and chicken blended, set into cubes and frozen. Thaw one cube per glider at dusk — balanced and portioned, nothing artificial.',
    image: asset('/images/food-cubes.jpg'),
    badge: 'Best seller',
  },
  {
    id: 'chicken-meatballs',
    name: 'Chicken Meatballs',
    category: 'Treats',
    price: 24,
    size: '150 g pack · frozen',
    blurb:
      'Chicken mince rolled by hand, boiled in plain water, then frozen. The review favourite for fussy eaters — serve one or two alongside their cubes.',
    image: asset('/images/food-meatballs.jpg'),
  },
]

export const boardingPerks = [
  {
    title: 'Their own room',
    body: 'Each family gets a separate enclosure in a quiet, air-conditioned room away from the grooming table.',
  },
  {
    title: 'Night-shift care',
    body: 'Food goes in when they actually wake up. We check in again before we close, every night.',
  },
  {
    title: 'Daily proof of life',
    body: 'One photo or short clip on WhatsApp each evening — eating, playing or curled in a pouch.',
  },
  {
    title: 'Their routine, kept',
    body: 'Send their food, medication or quirks. We follow your notes, not a generic schedule.',
  },
]

export const boardingChecklist = [
  'Their own cage — they stay in it, so the room smells like home',
  'Their favourite sleeping pouch, unwashed, so it smells like home',
  'Any medication or special food, with written instructions',
  'A recent health note if they have seen a vet in the last month',
  'Emergency contact and your travel dates',
]

export const careSteps = [
  {
    numeral: '01',
    title: 'A quiet handover',
    body: 'You arrive to a dim room and a warm towel. We weigh them, check their paws and let them settle into a pouch before we begin — no bright lights, no loud dryer.',
  },
  {
    numeral: '02',
    title: 'The trim itself',
    body: 'One paw at a time, with a soft file after. It takes minutes, but we never rush a nervous glider. If they need a break, we take one and finish on their terms.',
  },
  {
    numeral: '03',
    title: 'A note home',
    body: 'You get a photo, their weight and anything worth watching — a small cut, a dry patch, a nail that needs attention sooner. Care that continues after you leave.',
  },
]

export const testimonials = [
  {
    quote:
      'After trying the cubes my babies are getting more and more healthy. Will continue to repeat order in the future.',
    name: 'Xi Yue',
    detail: 'Facebook review · Sep 2021',
  },
  {
    quote:
      'My glider was a picky eater. After buying their meatballs, no more pickiness — I will be ordering again.',
    name: 'Sann Gew',
    detail: 'Facebook review · Aug 2021 · translated',
  },
  {
    quote: 'Great services! My gliders like the food so much! Will order again.',
    name: 'Wendy Gilders',
    detail: 'Facebook review · Mar 2020',
  },
]

export const faqs = [
  {
    q: 'Do I need an appointment?',
    a: 'Yes — the studio is appointment-only so the room stays quiet for the gliders. Message us on WhatsApp and we will confirm a slot, usually within a few hours during opening hours.',
  },
  {
    q: 'How often should nails be trimmed?',
    a: 'Most gliders need it every 3 to 4 weeks. If you notice nails catching on fleece, scratching skin or curling, it is time. We will note the date of your last trim so the next one is easy to plan.',
  },
  {
    q: 'Do you board birds too?',
    a: 'Yes. Our bird room is separate from the glider room, with its own air handling and lighting schedule. Message us with your bird species and cage size for a quote.',
  },
  {
    q: 'Do I need to bring my cage?',
    a: 'Please do. Gliders settle fastest in their own cage with their own pouch, so the stay happens at our place but in their setup. Bring the cage, the pouch and their usual food; we will show you where it goes at drop-off.',
  },
  {
    q: 'Do you sell gliders?',
    a: 'No. We are a care studio, not a breeder. We focus on nail cutting, food and boarding, and we are happy to help you care for the glider you already have.',
  },
  {
    q: 'What if my glider is unwell?',
    a: 'We do not treat illness. If your glider is showing symptoms, please see an exotic vet first. We can board a recovering glider only with clear instructions from your vet, and we will follow them exactly.',
  },
  {
    q: 'How do I pay?',
    a: 'Cash, DuitNow transfer or QR at the studio. For food orders, payment is confirmed on WhatsApp before pickup or delivery.',
  },
  {
    q: 'Can you host nail-cutting days for my shop?',
    a: 'Yes — we run nail-cutting days and supply our frozen food at trade rates to pet shops and breeders. Message us with your location and expected number of gliders.',
  },
]

export const values = [
  {
    title: 'Low light, low stress',
    body: 'Gliders are prey animals. Our studio is dim, quiet and closed to walk-ins, so they never meet a crowd.',
  },
  {
    title: 'Small, honest batches',
    body: 'Food is made weekly in small batches. If something is out of stock, we will tell you when it is back — not sell you an old tub.',
  },
  {
    title: 'Notes, not guesses',
    body: 'Every visit is logged: weight, nails, appetite, mood. It is how we notice a small change before it becomes a problem.',
  },
]
