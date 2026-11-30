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
    name: 'Nail trimming & grooming',
    tagline: 'Tiny nails, gentle hands',
    description:
      'Gliders grow sharp little nails that snag on fleece and scratch skin. We trim, file and check every paw in a calm, low-light setup — no sedation, no scruffing, no rush.',
    price: 'RM 15',
    unit: 'per glider',
    duration: '15 – 20 min',
    includes: [
      'Nail trim plus a soft file on every paw',
      'Paw, skin and fur check',
      'Weight log kept for every visit',
      'A written care note after the session',
    ],
    image: asset('/images/real-hand.jpg'),
    imageAlt: 'A sugar glider held belly-up in a keeper’s hand for a nail trim',
    tone: 'rose',
  },
  {
    id: 'pantry',
    name: 'Food & snack pantry',
    tagline: 'Built for a nocturnal appetite',
    description:
      'A small, carefully chosen pantry of staples, nectar, chicken meatballs and treats — portioned for real glider colonies and restocked weekly, so nothing sits on a shelf for months.',
    price: 'RM 18',
    unit: 'from, per pouch',
    duration: 'Ready today',
    includes: [
      'Balanced daily staple and nectar blends',
      'Chicken meatballs and calcium support',
      'Free portion guide with every first order',
      'Local pickup or delivery on request',
    ],
    image: asset('/images/starter-box.jpg'),
    imageAlt: 'A pink pantry box of glider food and treats on a table',
    tone: 'amber',
  },
  {
    id: 'hotel',
    name: 'Hotel & boarding',
    tagline: 'A soft landing while you travel',
    description:
      'A quiet, climate-controlled room with nightly playtime, fresh food and a photo update every evening. Bring their own cage and pouch, or use ours — either way, their routine stays intact.',
    price: 'RM 18',
    unit: 'per glider / night',
    duration: '2-night minimum',
    includes: [
      'Private enclosure, cleaned twice daily',
      'Fresh food served at their active hours',
      'Nightly photo and video update on WhatsApp',
      'Medication and supplement routines followed',
    ],
    image: asset('/images/boarding-suite.jpg'),
    imageAlt: 'A quiet boarding enclosure with branches, a wheel and a sleeping pouch',
    tone: 'mint',
  },
]

export type Product = {
  id: string
  name: string
  category: 'Staple' | 'Treats' | 'Supplements' | 'Gear'
  price: number
  size: string
  blurb: string
  image: string
  badge?: string
}

export const products: Product[] = [
  {
    id: 'main-food-cubes',
    name: 'Main Food Cubes',
    category: 'Staple',
    price: 32,
    size: '500 g tub',
    blurb: 'Fruit-and-veg cubes made in small batches and portioned for the week — no artificial ingredients, ready to serve, with calcium and phosphorus balanced.',
    image: asset('/images/food-cubes.jpg'),
    badge: 'Best seller',
  },
  {
    id: 'nectar-blend',
    name: 'Wild Nectar Blend',
    category: 'Staple',
    price: 28,
    size: '250 ml bottle',
    blurb: 'A smooth nectar to mix with water or drizzle over the staple — the first thing they go for at dusk.',
    image: asset('/images/nectar-bottle.jpg'),
  },
  {
    id: 'chicken-meatballs',
    name: 'Chicken Meatballs',
    category: 'Treats',
    price: 24,
    size: '150 g pack',
    blurb: 'Hand-rolled meatballs for fussy eaters — the review favourite. Serve two or three alongside their staple.',
    image: asset('/images/food-meatballs.jpg'),
  },
  {
    id: 'fruit-medley',
    name: 'Fruit & Berry Medley',
    category: 'Treats',
    price: 18,
    size: '120 g pouch',
    blurb: 'Freeze-dried papaya, blueberry and apple pieces for training, bonding and tiny apologies.',
    image: asset('/images/pantry-pouch.jpg'),
    badge: 'New',
  },
  {
    id: 'calcium-dust',
    name: 'Calcium + Mineral Dust',
    category: 'Supplements',
    price: 26,
    size: '60 g jar',
    blurb: 'A fine dust for their staple, supporting bone health and the calcium-to-phosphorus balance gliders need.',
    image: asset('/images/calcium-jar.jpg'),
  },
  {
    id: 'bonding-pouch',
    name: 'Cloud Bonding Pouch',
    category: 'Gear',
    price: 45,
    size: 'One size · fleece',
    blurb: 'A soft, breathable pouch that keeps them close to your heartbeat while they settle in.',
    image: asset('/images/bonding-pouch.jpg'),
  },
  {
    id: 'starter-pantry',
    name: 'Starter Pantry Box',
    category: 'Staple',
    price: 88,
    size: '5-piece set',
    blurb: 'Staple, nectar, protein, calcium and a treat pouch — everything a new glider parent needs in week one.',
    image: asset('/images/starter-box.jpg'),
    badge: 'Save RM 40',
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
    body: 'Send their supplements, medication or quirks. We follow your notes, not a generic schedule.',
  },
]

export const boardingChecklist = [
  'Their own cage, if they are attached to it (or use ours — daily fee applies)',
  'Their favourite sleeping pouch, unwashed, so it smells like home',
  'Any medication, supplements or special food, with written instructions',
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
    q: 'Can I use your cage instead of bringing mine?',
    a: 'You can. Our enclosures are set up with branches, a pouch and a wheel, and are cleaned between guests. There is a small daily fee for cage use — it is confirmed before you book.',
  },
  {
    q: 'Do you sell gliders?',
    a: 'No. We are a care studio, not a breeder. We focus on grooming, food and boarding, and we are happy to help you care for the glider you already have.',
  },
  {
    q: 'What if my glider is unwell?',
    a: 'We do not treat illness. If your glider is showing symptoms, please see an exotic vet first. We can board a recovering glider only with clear instructions from your vet, and we will follow them exactly.',
  },
  {
    q: 'How do I pay?',
    a: 'Cash, DuitNow transfer or QR at the studio. For pantry orders, payment is confirmed on WhatsApp before pickup or delivery.',
  },
  {
    q: 'Can you host grooming for my shop?',
    a: 'Yes — we run grooming days and stock the pantry for pet shops and breeders. Message us with your location and expected number of gliders for a trade rate.',
  },
]

export const values = [
  {
    title: 'Low light, low stress',
    body: 'Gliders are prey animals. Our studio is dim, quiet and closed to walk-ins, so they never meet a crowd.',
  },
  {
    title: 'Small, honest batches',
    body: 'The pantry is restocked weekly in small batches. If something is out of stock, we will tell you when it is back — not sell you an old pouch.',
  },
  {
    title: 'Notes, not guesses',
    body: 'Every visit is logged: weight, nails, appetite, mood. It is how we notice a small change before it becomes a problem.',
  },
]
