import { tr, tx, type Localized } from './i18n'

export type ServiceId = 'nails' | 'grooming' | 'hotel' | 'pantry' | 'trade' | 'other'

export const HOTEL_SERVICE: ServiceId = 'hotel'
export const PANTRY_SERVICE: ServiceId = 'pantry'

export const serviceOptions: { id: ServiceId; label: Localized }[] = [
  {
    id: 'nails',
    label: tx('Nail cutting only · RM 12', 'Potong kuku sahaja · RM 12', '仅修甲 · RM 12'),
  },
  {
    id: 'grooming',
    label: tx(
      'Full grooming · RM 20',
      'Dandanan penuh · RM 20',
      '全套护理 · RM 20',
    ),
  },
  { id: 'hotel', label: tx('Hotel & boarding', 'Hotel & penginapan', '寄宿服务') },
  { id: 'pantry', label: tx('Pantry order', 'Pesanan pantri', '粮仓订单') },
  {
    id: 'trade',
    label: tx('Trade / pet shop enquiry', 'Pertanyaan borong / kedai haiwan', '批发 / 宠物店询问'),
  },
  { id: 'other', label: tx('Something else', 'Lain-lain', '其他') },
]

export type ServiceKind = 'appointment' | 'hotel' | 'pantry' | 'enquiry'

/** What a service actually needs: a slot, a stay, an order, or just a question. */
export const serviceKind = (service: ServiceId): ServiceKind => {
  if (service === 'hotel') return 'hotel'
  if (service === 'pantry') return 'pantry'
  return service === 'nails' || service === 'grooming' ? 'appointment' : 'enquiry'
}

export const serviceLabel = (service: ServiceId) =>
  serviceOptions.find((option) => option.id === service)?.label ?? serviceOptions[0].label

export type TimeSlot = { value: string; label: Localized; startHour: number | null }

export const timeSlots: TimeSlot[] = [
  {
    value: 'morning',
    label: tx('Morning · 10am – 12pm', 'Pagi · 10 pagi – 12 tengah hari', '上午 · 10 点 – 12 点'),
    startHour: 10,
  },
  {
    value: 'afternoon',
    label: tx('Afternoon · 1pm – 4pm', 'Petang · 1 petang – 4 petang', '下午 · 1 点 – 4 点'),
    startHour: 13,
  },
  {
    value: 'evening',
    label: tx('Evening · 6pm – 9pm', 'Malam · 6 malam – 9 malam', '晚上 · 6 点 – 9 点'),
    startHour: 18,
  },
  {
    value: 'any',
    label: tx('Any time works', 'Bila-bila masa', '任何时间都行'),
    startHour: null,
  },
]

export const timeSlotLabel = (value: string, lang: 'en' | 'ms' | 'zh' = 'en') =>
  tr(timeSlots.find((slot) => slot.value === value)?.label ?? value, lang)

const slotStart = (value: string) => timeSlots.find((slot) => slot.value === value)?.startHour ?? null

export const foodOptions: { value: string; rate: number; label: Localized }[] = [
  {
    value: 'studio',
    rate: 18,
    label: tx(
      'Studio food provided · RM 18 per glider / night',
      'Makanan studio disediakan · RM 18 seekor / malam',
      '工作室提供食物 · 每只每晚 RM 18',
    ),
  },
  {
    value: 'own',
    rate: 15,
    label: tx(
      'I will bring their food · RM 15 per glider / night',
      'Saya bawa makanan mereka · RM 15 seekor / malam',
      '我自备食物 · 每只每晚 RM 15',
    ),
  },
]

export type BookingForm = {
  name: string
  service: ServiceId
  gliders: string
  date: string
  time: string
  checkIn: string
  checkOut: string
  food: string
  notes: string
}

export const emptyBooking: BookingForm = {
  name: '',
  service: 'nails',
  gliders: '1',
  date: '',
  time: timeSlots[0].value,
  checkIn: '',
  checkOut: '',
  food: foodOptions[0].value,
  notes: '',
}

export const foodRate = (food: string) =>
  foodOptions.find((option) => option.value === food)?.rate ?? foodOptions[0].rate

export const today = (now: Date = new Date()) => {
  const month = `${now.getMonth() + 1}`.padStart(2, '0')
  const day = `${now.getDate()}`.padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export const addDays = (iso: string, days: number) => {
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  date.setDate(date.getDate() + days)
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

/** Nights between two date-input values; 0 when either is missing or the range is reversed. */
export const nightsBetween = (checkIn: string, checkOut: string) => {
  if (!checkIn || !checkOut) return 0
  const start = Date.parse(`${checkIn}T00:00:00`)
  const end = Date.parse(`${checkOut}T00:00:00`)
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 0
  return Math.round((end - start) / 86_400_000)
}

const prettyDate = (iso: string) => {
  if (!iso) return ''
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export const gliderCount = (form: BookingForm) => Math.max(1, Number(form.gliders) || 1)

export const stayNights = (form: BookingForm) => nightsBetween(form.checkIn, form.checkOut)

export const stayEstimate = (form: BookingForm) => {
  const nights = stayNights(form)
  return nights > 0 ? nights * gliderCount(form) * foodRate(form.food) : 0
}

export type BookingProblem =
  | ''
  | 'name'
  | 'hotelGliders'
  | 'checkIn'
  | 'checkOut'
  | 'checkInPast'
  | 'checkOutOrder'
  | 'twoNights'
  | 'date'
  | 'datePast'
  | 'slotStarted'

export const validateBooking = (form: BookingForm): BookingProblem => {
  if (!form.name.trim()) return 'name'
  const kind = serviceKind(form.service)
  if (kind === 'pantry' || kind === 'enquiry') return ''

  if (kind === 'hotel') {
    if (Number(form.gliders) < 1) return 'hotelGliders'
    if (!form.checkIn) return 'checkIn'
    if (!form.checkOut) return 'checkOut'
    if (form.checkIn < today()) return 'checkInPast'
    const nights = nightsBetween(form.checkIn, form.checkOut)
    if (nights < 1) return 'checkOutOrder'
    if (nights < 2) return 'twoNights'
    return ''
  }

  if (!form.date) return 'date'
  if (form.date < today()) return 'datePast'
  const startHour = slotStart(form.time)
  if (form.date === today() && startHour !== null) {
    const now = new Date()
    if (startHour * 60 <= now.getHours() * 60 + now.getMinutes()) return 'slotStarted'
  }
  return ''
}

/**
 * The message the customer sends us. English, so the pack-up list reads the same
 * however the site is viewed; no totals, because every price is fixed.
 */
export const buildBookingMessage = (form: BookingForm) => {
  const gliders = gliderCount(form)
  const kind = serviceKind(form.service)

  if (kind === 'pantry') {
    return [
      'Hi MyGliderStories! I would like to order some food from the pantry please 🌿',
      `Name: ${form.name || '—'}`,
      `Remarks: ${form.notes.trim() || '—'}`,
      'I will send my item list in this chat. Thank you!',
    ].join('\n')
  }

  if (kind === 'enquiry') {
    const intro =
      form.service === 'trade'
        ? 'Hi MyGliderStories! I have a trade / pet shop enquiry.'
        : 'Hi MyGliderStories! I have a question about my glider.'
    return [
      intro,
      `Name: ${form.name || '—'}`,
      `Remarks: ${form.notes.trim() || '—'}`,
      'Thank you!',
    ].join('\n')
  }

  if (kind === 'hotel') {
    const nights = nightsBetween(form.checkIn, form.checkOut)
    const rate = foodRate(form.food)
    return [
      'Hi MyGliderStories! I would like to book a hotel stay please 🌿',
      `Name: ${form.name || '—'}`,
      `Gliders staying: ${gliders}`,
      `Check-in: ${prettyDate(form.checkIn) || '—'}`,
      `Drop-off time: ${timeSlotLabel(form.time)}`,
      `Check-out: ${prettyDate(form.checkOut) || '—'}`,
      `Duration: ${nights} night${nights === 1 ? '' : 's'}`,
      `Food: ${form.food === 'own' ? 'I will bring their food' : 'Studio food provided'} (RM ${rate} per glider / night)`,
      `Remarks: ${form.notes.trim() || '—'}`,
      '',
      'I understand stays are first come, first served — please let me know if these dates are available. Thank you!',
    ].join('\n')
  }

  return [
    'Hi MyGliderStories! I would like to book an appointment please 🌿',
    `Name: ${form.name || '—'}`,
    `Service: ${tr(serviceLabel(form.service), 'en')}`,
    `Gliders: ${gliders}`,
    `Preferred date: ${prettyDate(form.date) || 'flexible'}`,
    `Preferred time: ${timeSlotLabel(form.time)}`,
    `Remarks: ${form.notes.trim() || '—'}`,
    '',
    'Please let me know if this slot is available. Thank you!',
  ].join('\n')
}
