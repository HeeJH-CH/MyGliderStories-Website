import {
  productImage,
  products,
  type Product,
  type ProductVariant,
  type VariantChoice,
} from '../data/content'
import { tr, tx, type Lang, type Localized } from './i18n'

const STORAGE_KEY = 'mgs-order-v2'

export type OrderLine = { productId: string; variantId: string; qty: number; addons?: string[] }

export type CartItem = {
  product: Product
  variant: ProductVariant
  addons: VariantChoice[]
  qty: number
  key: string
  label: string
  enLabel: string
  price: number
  /** Card photo for the chosen base/flavour/add-ons. */
  image: string
}

export type Fulfilment = 'pickup' | 'delivery'

export type OrderDetails = {
  name: string
  fulfilment: Fulfilment
  address: string
  date: string
  time: string
  notes: string
}

export const emptyDetails: OrderDetails = {
  name: '',
  fulfilment: 'pickup',
  address: '',
  date: '',
  time: '',
  notes: '',
}

export const fulfilmentOptions: { value: Fulfilment; label: Localized; hint: Localized }[] = [
  {
    value: 'pickup',
    label: tx('Pickup at the studio', 'Ambil di studio', '到工作室自取'),
    hint: tx('Klang · by appointment', 'Klang · dengan temu janji', '巴生 · 需预约'),
  },
  {
    value: 'delivery',
    label: tx('Delivery to me', 'Hantar ke alamat saya', '配送到我这里'),
    hint: tx('Charge confirmed on WhatsApp', 'Caj disahkan di WhatsApp', '运费在 WhatsApp 确认'),
  },
]

/** One cart line is product + variant + the supplements mixed into that batch. */
export const lineKey = (productId: string, variantId: string, addons: string[] = []) =>
  [productId, variantId, [...addons].sort().join('+')].filter(Boolean).join(':')

const addonChoices = (product: Product, ids: string[] = []): VariantChoice[] =>
  product.addons?.choices.filter((choice) => ids.includes(choice.id)) ?? []

const addonPrice = (product: Product, addons: VariantChoice[]) =>
  product.addons ? product.addons.price * addons.length : 0

const itemLabel = (variant: ProductVariant, addons: VariantChoice[], lang: Lang) => {
  const base = tr(variant.label, lang)
  const extras = addons.map((addon) => tr(addon.label, lang))
  return extras.length ? `${base} · + ${extras.join(' + ')}` : base
}

const enItemLabel = (variant: ProductVariant, addons: VariantChoice[]) => {
  const extras = addons.map((addon) => tr(addon.label, 'en'))
  return extras.length ? `${tr(variant.label, 'en')} · + ${extras.join(' + ')}` : tr(variant.label, 'en')
}

export const loadLines = (): OrderLine[] => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as OrderLine[]
    if (!Array.isArray(parsed)) return []
    return parsed.flatMap((line) => {
      const product = products.find((item) => item.id === line.productId)
      const variant = product?.variants.find((item) => item.id === line.variantId)
      if (!product || !variant || !(line.qty > 0)) return []
      return [
        {
          productId: line.productId,
          variantId: line.variantId,
          qty: line.qty,
          addons: addonChoices(product, line.addons).map((choice) => choice.id),
        },
      ]
    })
  } catch {
    return []
  }
}

export const saveLines = (lines: OrderLine[]) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
  } catch {
    /* storage disabled — the cart still works for this visit */
  }
}

export const detailLines = (lines: OrderLine[], lang: Lang = 'en'): CartItem[] =>
  lines.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId)
    const variant = product?.variants.find((item) => item.id === line.variantId)
    if (!product || !variant) return []
    const addons = addonChoices(product, line.addons)
    return [
      {
        product,
        variant,
        addons,
        qty: line.qty,
        key: lineKey(line.productId, line.variantId, addons.map((addon) => addon.id)),
        label: itemLabel(variant, addons, lang),
        enLabel: enItemLabel(variant, addons),
        price: variant.price + addonPrice(product, addons),
        image: productImage(
          product,
          variant.options,
          addons.map((addon) => addon.id),
        ).src,
      },
    ]
  })

export const cartCount = (lines: OrderLine[]) => lines.reduce((total, line) => total + line.qty, 0)

export const cartTotal = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.price * item.qty, 0)

const pad = (value: number) => `${value}`.padStart(2, '0')

const toDateInput = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

const localeOf = (lang: Lang) => (lang === 'ms' ? 'ms-MY' : lang === 'zh' ? 'zh-CN' : 'en-GB')

export type OrderDay = { value: string; label: string; detail: string }

/** The next two weeks of pickup or delivery days, starting today. */
export const orderDayOptions = (count = 10, lang: Lang = 'en', now: Date = new Date()): OrderDay[] => {
  const start = new Date(now)
  start.setHours(0, 0, 0, 0)
  const locale = localeOf(lang)
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    const label =
      index === 0
        ? tr(tx('Today', 'Hari ini', '今天'), lang)
        : index === 1
          ? tr(tx('Tomorrow', 'Esok', '明天'), lang)
          : date.toLocaleDateString(locale, { weekday: 'short' })
    return {
      value: toDateInput(date),
      label,
      detail: date.toLocaleDateString(locale, { day: 'numeric', month: 'short' }),
    }
  })
}

export type OrderTime = { value: string; label: string }

const OPEN_MINUTES = 10 * 60
const LAST_SLOT_MINUTES = 20 * 60 + 30
const SLOT_STEP = 30

/** Studio hours in half-hour slots, with anything under an hour away removed for today. */
export const orderTimeOptions = (date: string, lang: Lang = 'en', now: Date = new Date()): OrderTime[] => {
  const slots: OrderTime[] = []
  for (let minutes = OPEN_MINUTES; minutes <= LAST_SLOT_MINUTES; minutes += SLOT_STEP) {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    slots.push({
      value: `${pad(hours)}:${pad(mins)}`,
      label: new Date(2000, 0, 1, hours, mins).toLocaleTimeString(localeOf(lang), {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }),
    })
  }
  if (!date) return slots
  const earliest = now.getTime() + 60 * 60 * 1000
  return slots.filter((slot) => new Date(`${date}T${slot.value}`).getTime() >= earliest)
}

export const formatOrderWhen = (date: string, time: string, lang: Lang = 'en') => {
  if (!date || !time) return ''
  const value = new Date(`${date}T${time}`)
  if (Number.isNaN(value.getTime())) return `${date} ${time}`
  return value.toLocaleString(localeOf(lang), {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

export type OrderProblem =
  | ''
  | 'orderEmpty'
  | 'orderName'
  | 'orderAddress'
  | 'orderDate'
  | 'orderTime'
  | 'orderDatePast'
  | 'orderWhenInvalid'
  | 'orderTooSoon'

export const validateOrder = (details: OrderDetails, items: CartItem[]): OrderProblem => {
  if (items.length === 0) return 'orderEmpty'
  if (!details.name.trim()) return 'orderName'
  if (details.fulfilment === 'delivery' && details.address.trim().length < 10) return 'orderAddress'
  if (!details.date) return 'orderDate'
  if (!details.time) return 'orderTime'
  if (details.date < toDateInput(new Date())) return 'orderDatePast'
  const when = new Date(`${details.date}T${details.time}`)
  if (Number.isNaN(when.getTime())) return 'orderWhenInvalid'
  if (when.getTime() < Date.now() + 60 * 60 * 1000) return 'orderTooSoon'
  return ''
}

/**
 * The message the customer sends us. Prices are fixed, so it lists what to pack and
 * when — no subtotal — and hands the delivery charge back to the chat.
 */
export const buildOrderMessage = (items: CartItem[], details: OrderDetails) => {
  const lines = items.map((item) => {
    const name = tr(item.product.name, 'en')
    return `• ${name} (${item.enLabel}) × ${item.qty} — RM ${item.price * item.qty}`
  })
  const delivery = details.fulfilment === 'delivery'

  const body = [
    'Hi MyGliderStories! I would like to place an order please 🌿',
    '',
    ...lines,
    '',
    `Name: ${details.name.trim() || '—'}`,
    delivery ? 'Pickup or delivery: Delivery' : 'Pickup or delivery: Pickup at the studio',
    ...(delivery ? [`Address: ${details.address.trim() || '—'}`] : []),
    `Preferred date and time: ${formatOrderWhen(details.date, details.time)}`,
    `Remarks: ${details.notes.trim() || '—'}`,
    '',
    delivery
      ? 'I understand delivery is charged separately — please let me know the delivery fee and the best time to send it. Thank you!'
      : 'I will collect at the studio — please let me know once it is ready and a good time to come by. Thank you!',
  ]

  return body.join('\n').trim()
}
