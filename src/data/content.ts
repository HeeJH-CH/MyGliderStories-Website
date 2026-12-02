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
      'Gliders grow sharp little nails that snag on fleece and scratch skin. We trim and check every paw in a calm, low-light setup — no sedation, no scruffing, no rush. Prefer the full tidy-up? Nails, ear cleaning and a body wipe are RM 20.',
    price: 'RM 12',
    unit: 'per glider',
    duration: '10 – 15 min',
    includes: [
      'Nail trim on every paw',
      'Paw, skin and fur check',
      'Full grooming — nails, ears, body wipe — RM 20',
      'A written care note after the session',
    ],
    image: asset('/images/nails-trim.jpg'),
    imageAlt:
      'A keeper holding a sugar glider steady while trimming the nails on its front paw with small clippers',
    tone: 'rose',
  },
  {
    id: 'main-food',
    name: 'Frozen main food',
    tagline: 'Fruit, veg and chicken, balanced',
    description:
      'The everyday food we feed our own seven gliders: fruit and vegetable blended to their calcium-to-phosphorus ratio, set into cubes and frozen. Choose the basic series or add chicken, and we can mix in calcium, multivitamin or Ensure at the same time. Thaw one cube per glider at dusk.',
    price: 'RM 10',
    unit: 'small tub · RM 18 large',
    duration: 'Frozen, ready today',
    includes: [
      'Basic series (fruit + veg): RM 10 small / RM 18 large',
      'Chicken series (fruit + veg + chicken): RM 25 / RM 38',
      'Calcium, multivitamin or Ensure mixed in on request',
      'Free portion guide with every first order',
    ],
    image: asset('/images/food-cubes.jpg'),
    imageAlt:
      'Orange main-food cubes filling a clear tub, with the studio’s red and white mygliderstories label on the lid',
    tone: 'amber',
  },
  {
    id: 'meatballs',
    name: 'Chicken meatballs',
    tagline: 'Three flavours, boiled in plain water',
    description:
      'Chicken mince rolled by hand and boiled in plain water, then frozen. ORI is a mix of vegetables, RED is beetroot, PURPLE is purple cabbage. The review favourite for fussy eaters — serve one or two alongside their cubes at dusk.',
    price: 'RM 8',
    unit: '50 g · RM 13 for 100 g',
    duration: 'Frozen, ready today',
    includes: [
      'Hand-rolled chicken mince, nothing added',
      'ORI, RED (beetroot) or PURPLE (purple cabbage)',
      '50 g RM 8 · 100 g RM 13',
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
      'A quiet, air-conditioned room with two meals a day, nightly playtime and a photo update every evening. They stay in their own cage with their own pouch, so the routine — and the smell of home — stays intact. RM 15 a night if you bring their food.',
    price: 'RM 18',
    unit: 'per glider / night',
    duration: '2-night minimum',
    includes: [
      'Their own cage in a private, air-conditioned room',
      'Two meals a day, served at their active hours',
      'Video and picture updates every evening',
      'RM 15 a night if you provide their food',
    ],
    image: asset('/images/glider-pouch.jpg'),
    imageAlt: 'A sugar glider curled in its yellow fleece pouch inside its own cage',
    tone: 'rose',
  },
]

export type MenuRow = { label: string; small: string; large: string; hint?: string }

export type MenuGroup = {
  id: string
  title: string
  note: string
  columns: [string, string]
  rows: MenuRow[]
}

export const foodMenu: MenuGroup[] = [
  {
    id: 'basic',
    title: 'Basic series',
    note: 'Fruits + veg',
    columns: ['Small', 'Large'],
    rows: [
      { label: 'Basic only', small: 'RM 10', large: 'RM 18' },
      { label: 'Basic + calcium', small: 'RM 15', large: 'RM 28' },
      { label: 'Basic + multivitamin', small: 'RM 15', large: 'RM 28' },
      { label: 'Basic + Ensure', small: 'RM 15', large: 'RM 28' },
    ],
  },
  {
    id: 'chicken',
    title: 'Chicken series',
    note: 'Fruits + veg + chicken',
    columns: ['Small', 'Large'],
    rows: [
      { label: 'Chicken only', small: 'RM 25', large: 'RM 38' },
      { label: 'Chicken + calcium', small: 'RM 30', large: 'RM 48' },
      { label: 'Chicken + multivitamin', small: 'RM 30', large: 'RM 48' },
      { label: 'Chicken + Ensure', small: 'RM 30', large: 'RM 48' },
    ],
  },
]

export const meatballMenu = [
  { flavour: 'ORI', detail: 'Mix of veg', small: 'RM 8', large: 'RM 13' },
  { flavour: 'RED', detail: 'Beetroot', small: 'RM 8', large: 'RM 13' },
  { flavour: 'PURPLE', detail: 'Purple cabbage', small: 'RM 8', large: 'RM 13' },
]

export const careMenu = [
  { label: 'Nail cutting', detail: 'Every paw, filed after', price: 'RM 12', unit: 'per glider' },
  { label: 'Full grooming', detail: 'Nails + ear cleaning + body wipe', price: 'RM 20', unit: 'per glider' },
  { label: 'Pet hotel · food provided', detail: '2 meals a day, air-conditioned, daily updates', price: 'RM 18', unit: 'per glider / day' },
  { label: 'Pet hotel · you bring their food', detail: 'Same stay, their usual food and supplements', price: 'RM 15', unit: 'per glider / day' },
  { label: 'Special care', detail: 'Pregnancy, medication or a special diet', price: 'Quoted', unit: 'after we chat' },
]

export type VariantChoice = { id: string; label: string; note?: string }

export type VariantGroup = { key: string; label: string; choices: VariantChoice[] }

export type ProductVariant = {
  id: string
  label: string
  detail: string
  price: number
  /** Choice id per group key — how the card works out which variant is selected. */
  options: Record<string, string>
}

/** Optional extras the customer can stack on one item (e.g. supplements in a batch). */
export type ProductAddons = {
  key: string
  label: string
  price: number
  choices: VariantChoice[]
}

export type Product = {
  id: string
  name: string
  category: 'Main food' | 'Meatballs'
  blurb: string
  note?: string
  image: string
  imageAlt: string
  badge?: string
  groups: VariantGroup[]
  variants: ProductVariant[]
  addons?: ProductAddons
}

const foodSizes = [
  { id: 'small', label: 'Small', basic: 10, chicken: 25 },
  { id: 'large', label: 'Large', basic: 18, chicken: 38 },
] as const

const supplementChoices: VariantChoice[] = [
  { id: 'calcium', label: 'Calcium', note: 'Mixed into the batch' },
  { id: 'multivitamin', label: 'Multivitamin', note: 'Mixed into the batch' },
  { id: 'ensure', label: 'Ensure', note: 'Mixed into the batch' },
]

const foodVariants = (series: 'basic' | 'chicken', detail: string): ProductVariant[] =>
  foodSizes.map((size) => ({
    id: `${series}-${size.id}`,
    label: size.label,
    detail,
    price: size[series],
    options: { size: size.id },
  }))

const foodGroups: VariantGroup[] = [
  {
    key: 'size',
    label: 'Size',
    choices: [
      { id: 'small', label: 'Small' },
      { id: 'large', label: 'Large' },
    ],
  },
]

const foodAddons: ProductAddons = {
  key: 'supplements',
  label: 'Supplements',
  price: 5,
  choices: supplementChoices,
}

const meatballFlavours = [
  { id: 'ori', label: 'ORI', note: 'Mix of veg' },
  { id: 'red', label: 'RED', note: 'Beetroot' },
  { id: 'purple', label: 'PURPLE', note: 'Purple cabbage' },
] as const

const meatballSizes = [
  { id: '50g', label: '50 g', price: 8, note: 'Trial pack' },
  { id: '100g', label: '100 g', price: 13, note: 'Regular pack' },
] as const

const meatballVariants: ProductVariant[] = meatballFlavours.flatMap((flavour) =>
  meatballSizes.map((size) => ({
    id: `${flavour.id}-${size.id}`,
    label: `${flavour.label} · ${size.label}`,
    detail: `${flavour.note} · ${size.note}`,
    price: size.price,
    options: { flavour: flavour.id, size: size.id },
  })),
)

export const products: Product[] = [
  {
    id: 'main-food-basic',
    name: 'Frozen Main Food · Basic',
    category: 'Main food',
    blurb:
      'Fruit and vegetable blended to the calcium-to-phosphorus ratio a glider needs, set into cubes and frozen in small batches. Pick a size, then add any supplements you want mixed into that batch.',
    note: 'Extra fruit or veg can be added for RM 5 — tell us in the notes.',
    image: asset('/images/food-cubes.jpg'),
    imageAlt: 'Orange main-food cubes packed into a clear tub with the mygliderstories label on the lid',
    badge: 'Best seller',
    groups: foodGroups,
    variants: foodVariants('basic', 'Fruits + veg'),
    addons: foodAddons,
  },
  {
    id: 'main-food-chicken',
    name: 'Frozen Main Food · Chicken',
    category: 'Main food',
    blurb:
      'The same fruit and vegetable base with chicken blended in, for gliders who need a little more. Pick a size, then add any supplements — cubed, labelled and frozen the day it is made.',
    note: 'Extra fruit or veg can be added for RM 5 — tell us in the notes.',
    image: asset('/images/food-prep.jpg'),
    imageAlt: 'Four tubs of freshly blended main food, poured and ready for the freezer',
    groups: foodGroups,
    variants: foodVariants('chicken', 'Fruits + veg + chicken'),
    addons: foodAddons,
  },
  {
    id: 'chicken-meatballs',
    name: 'Chicken Meatballs',
    category: 'Meatballs',
    blurb:
      'Chicken mince rolled by hand, boiled in plain water, then frozen. Choose a flavour — ORI (mix of veg), RED (beetroot) or PURPLE (purple cabbage) — and a pack size.',
    note: 'One or two meatballs alongside their cubes at dusk.',
    image: asset('/images/food-meatballs.jpg'),
    imageAlt: 'Chicken meatballs in a pot of plain water, freshly boiled before freezing',
    groups: [
      {
        key: 'flavour',
        label: 'Flavour',
        choices: meatballFlavours.map((flavour) => ({
          id: flavour.id,
          label: flavour.label,
          note: flavour.note,
        })),
      },
      {
        key: 'size',
        label: 'Pack size',
        choices: meatballSizes.map((size) => ({ id: size.id, label: size.label })),
      },
    ],
    variants: meatballVariants,
  },
]

export const boardingPerks = [
  {
    title: 'Their own room',
    body: 'Each family gets a separate enclosure in a quiet, air-conditioned room away from the grooming table.',
  },
  {
    title: 'Two meals a day',
    body: 'Food goes in when they actually wake up, and again before we close — never one big morning bowl.',
  },
  {
    title: 'Daily proof of life',
    body: 'A photo or short video on WhatsApp each evening — eating, playing or curled in a pouch.',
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
    q: 'How much is a nail trim?',
    a: 'RM 12 per glider for nail cutting. Full grooming — nail cutting, ear cleaning and a body wipe — is RM 20 per glider. Hotel stays are RM 18 a night with food provided, or RM 15 if you bring their food.',
  },
  {
    q: 'How often should nails be trimmed?',
    a: 'Most gliders need it every 3 to 4 weeks. If you notice nails catching on fleece, scratching skin or curling, it is time. We will note the date of your last trim so the next one is easy to plan.',
  },
  {
    q: 'Can I choose what goes into the food?',
    a: 'Yes. Start from the basic series (fruit and veg) or the chicken series, pick small or large, and tell us if you want calcium, multivitamin or Ensure mixed into the batch. Extra fruit or veg can be added for RM 5 — we mix it in, we do not sell the powders separately.',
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
    a: 'No. We are a care studio, not a breeder. We focus on nail cutting, grooming, food and boarding, and we are happy to help you care for the glider you already have.',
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
    q: 'Can you host a nail-cutting day for my shop?',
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
