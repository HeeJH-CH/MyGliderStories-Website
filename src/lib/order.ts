import { products, type Product, type ProductVariant, type VariantChoice } from '../data/content'

const STORAGE_KEY = 'mgs-order-v2'

export type OrderLine = { productId: string; variantId: string; qty: number; addons?: string[] }

export type CartItem = {
  product: Product
  variant: ProductVariant
  addons: VariantChoice[]
  qty: number
  key: string
  label: string
  price: number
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

export const fulfilmentOptions: { value: Fulfilment; label: string; hint: string }[] = [
  { value: 'pickup', label: 'Pickup at the studio', hint: 'Klang · by appointment' },
  { value: 'delivery', label: 'Delivery to me', hint: 'Fee and slot confirmed on WhatsApp' },
]

/** One cart line is product + variant + the supplements mixed into that batch. */
export const lineKey = (productId: string, variantId: string, addons: string[] = []) =>
  [productId, variantId, [...addons].sort().join('+')].filter(Boolean).join(':')

const addonChoices = (product: Product, ids: string[] = []): VariantChoice[] =>
  product.addons?.choices.filter((choice) => ids.includes(choice.id)) ?? []

const addonPrice = (product: Product, addons: VariantChoice[]) =>
  product.addons ? product.addons.price * addons.length : 0

const itemLabel = (variant: ProductVariant, addons: VariantChoice[]) =>
  addons.length ? `${variant.label} · + ${addons.map((addon) => addon.label).join(' + ')}` : variant.label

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

export const detailLines = (lines: OrderLine[]): CartItem[] =>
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
        label: itemLabel(variant, addons),
        price: variant.price + addonPrice(product, addons),
      },
    ]
  })

export const cartCount = (lines: OrderLine[]) => lines.reduce((total, line) => total + line.qty, 0)

export const cartTotal = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.price * item.qty, 0)

const pad = (value: number) => `${value}`.padStart(2, '0')

const toDateInput = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export type OrderDay = { value: string; label: string; detail: string }

/** The next two weeks of pickup or delivery days, starting today. */
export const orderDayOptions = (count = 10, now: Date = new Date()): OrderDay[] => {
  const start = new Date(now)
  start.setHours(0, 0, 0, 0)
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    return {
      value: toDateInput(date),
      label:
        index === 0
          ? 'Today'
          : index === 1
            ? 'Tomorrow'
            : date.toLocaleDateString('en-GB', { weekday: 'short' }),
      detail: date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
    }
  })
}

export type OrderTime = { value: string; label: string }

const OPEN_MINUTES = 10 * 60
const LAST_SLOT_MINUTES = 20 * 60 + 30
const SLOT_STEP = 30

/** Studio hours in half-hour slots, with anything under an hour away removed for today. */
export const orderTimeOptions = (date: string, now: Date = new Date()): OrderTime[] => {
  const slots: OrderTime[] = []
  for (let minutes = OPEN_MINUTES; minutes <= LAST_SLOT_MINUTES; minutes += SLOT_STEP) {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    slots.push({
      value: `${pad(hours)}:${pad(mins)}`,
      label: new Date(2000, 0, 1, hours, mins).toLocaleTimeString('en-GB', {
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

export const formatOrderWhen = (date: string, time: string) => {
  if (!date || !time) return ''
  const value = new Date(`${date}T${time}`)
  if (Number.isNaN(value.getTime())) return `${date} ${time}`
  return value.toLocaleString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

export const validateOrder = (details: OrderDetails, items: CartItem[]) => {
  if (items.length === 0) return 'Add at least one tub or pack before sending.'
  if (!details.name.trim()) return 'Please add your name so we know who is ordering.'
  if (details.fulfilment === 'delivery' && details.address.trim().length < 10) {
    return 'Please add the full delivery address — street, area and postcode.'
  }
  if (!details.date) return 'Please choose the day you would like to collect or receive the order.'
  if (!details.time) return 'Please choose a time for your pickup or delivery.'
  if (details.date < toDateInput(new Date())) {
    return 'Please choose today or a later date.'
  }
  const when = new Date(`${details.date}T${details.time}`)
  if (Number.isNaN(when.getTime())) {
    return 'That date and time does not look right — please pick it again.'
  }
  if (when.getTime() < Date.now() + 60 * 60 * 1000) {
    return 'Please choose a date and time at least 1 hour from now.'
  }
  return ''
}

export const buildOrderMessage = (items: CartItem[], details: OrderDetails) => {
  const total = cartTotal(items)
  const lines = items.map(
    (item) => `• ${item.product.name} (${item.label}) × ${item.qty} — RM ${item.price * item.qty}`,
  )

  const body = [
    'Hi MyGliderStories! I would like to order:',
    '',
    ...lines,
    '',
    `Subtotal: RM ${total}`,
    '',
    `Name: ${details.name.trim() || '—'}`,
    `Pickup or delivery: ${details.fulfilment === 'delivery' ? 'Delivery' : 'Pickup at the studio'}`,
    details.fulfilment === 'delivery' ? `Address: ${details.address.trim() || '—'}` : '',
    `Preferred date / time: ${formatOrderWhen(details.date, details.time)}`,
    `Remarks: ${details.notes.trim() || '—'}`,
    '',
    details.fulfilment === 'delivery'
      ? 'Please confirm stock, the delivery fee and the delivery slot. No payment is made online.'
      : 'Please confirm stock and a pickup time. No payment is made online.',
  ]

  return body.join('\n').replace(/\n{3,}/g, '\n\n').trim()
}
