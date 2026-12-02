export const HOTEL_SERVICE = 'Hotel & boarding'
export const PANTRY_SERVICE = 'Pantry order'

export const serviceOptions = [
  'Nail cutting (RM 12)',
  'Full grooming (RM 20)',
  HOTEL_SERVICE,
  PANTRY_SERVICE,
  'Trade / pet shop enquiry',
  'Something else',
]

const appointmentServices = ['Nail cutting (RM 12)', 'Full grooming (RM 20)']

export type ServiceKind = 'appointment' | 'hotel' | 'pantry' | 'enquiry'

/** What a service actually needs: a slot, a stay, an order, or just a question. */
export const serviceKind = (service: string): ServiceKind => {
  if (service === HOTEL_SERVICE) return 'hotel'
  if (service === PANTRY_SERVICE) return 'pantry'
  return appointmentServices.includes(service) ? 'appointment' : 'enquiry'
}

export const isHotel = (service: string) => serviceKind(service) === 'hotel'
export const isPantry = (service: string) => serviceKind(service) === 'pantry'

export type TimeSlot = { value: string; label: string; startHour: number | null }

export const timeSlots: TimeSlot[] = [
  { value: 'morning', label: 'Morning · 10am – 12pm', startHour: 10 },
  { value: 'afternoon', label: 'Afternoon · 1pm – 4pm', startHour: 13 },
  { value: 'evening', label: 'Evening · 6pm – 9pm', startHour: 18 },
  { value: 'any', label: 'Any time works', startHour: null },
]

export const timeSlotLabel = (value: string) =>
  timeSlots.find((slot) => slot.value === value)?.label ?? value

const slotStart = (value: string) => timeSlots.find((slot) => slot.value === value)?.startHour ?? null

export const foodOptions = [
  { value: 'Studio food provided', rate: 18, label: 'Studio food provided · RM 18 per glider / night' },
  { value: 'Own food', rate: 15, label: 'I will bring their food · RM 15 per glider / night' },
] as const

export type BookingForm = {
  name: string
  service: string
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
  service: serviceOptions[0],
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

export const validateBooking = (form: BookingForm) => {
  if (!form.name.trim()) return 'Please add your name so we know who is messaging.'
  const kind = serviceKind(form.service)
  if (kind === 'pantry' || kind === 'enquiry') return ''

  if (kind === 'hotel') {
    if (Number(form.gliders) < 1) return 'Please tell us how many gliders are staying.'
    if (!form.checkIn) return 'Please choose the check-in date for the stay.'
    if (!form.checkOut) return 'Please choose the check-out date so we know how long they are staying.'
    if (form.checkIn < today()) return 'The check-in date cannot be in the past.'
    const nights = nightsBetween(form.checkIn, form.checkOut)
    if (nights < 1) return 'The check-out date needs to be after the check-in date.'
    if (nights < 2) return 'Hotel stays have a 2-night minimum — please pick a later check-out date.'
    return ''
  }

  if (!form.date) return 'Please choose the day you would like to come in.'
  if (form.date < today()) return 'Please choose today or a later date.'
  const startHour = slotStart(form.time)
  if (form.date === today() && startHour !== null) {
    const now = new Date()
    if (startHour * 60 <= now.getHours() * 60 + now.getMinutes()) {
      return 'That slot has already started today — please pick a later time or another day.'
    }
  }
  return ''
}

export const buildBookingMessage = (form: BookingForm) => {
  const gliders = gliderCount(form)
  const kind = serviceKind(form.service)

  if (kind === 'pantry') {
    return [
      'Hi MyGliderStories! I would like to order from the pantry.',
      `Name: ${form.name || '—'}`,
      `Remarks: ${form.notes.trim() || '—'}`,
      'I will send my item list in this chat.',
    ].join('\n')
  }

  if (kind === 'enquiry') {
    const intro =
      form.service === 'Trade / pet shop enquiry'
        ? 'Hi MyGliderStories! I have a trade / pet shop enquiry.'
        : 'Hi MyGliderStories! I have a question about my glider.'
    return [intro, `Name: ${form.name || '—'}`].join('\n') + `\nRemarks: ${form.notes.trim() || '—'}`
  }

  if (kind === 'hotel') {
    const nights = nightsBetween(form.checkIn, form.checkOut)
    const rate = foodRate(form.food)
    const estimate = nights * gliders * rate
    return [
      'Hi MyGliderStories! I would like to book a hotel stay.',
      `Name: ${form.name || '—'}`,
      `Service: ${HOTEL_SERVICE}`,
      `Gliders staying: ${gliders}`,
      `Check-in: ${prettyDate(form.checkIn) || '—'}`,
      `Drop-off time: ${timeSlotLabel(form.time)}`,
      `Check-out: ${prettyDate(form.checkOut) || '—'}`,
      `Duration: ${nights} night${nights === 1 ? '' : 's'}`,
      `Food: ${form.food} (RM ${rate} per glider / night)`,
      estimate > 0 ? `Estimated total: RM ${estimate}` : '',
      `Remarks: ${form.notes.trim() || '—'}`,
      'Please confirm availability and the final rate on WhatsApp.',
    ]
      .filter(Boolean)
      .join('\n')
  }

  return [
    'Hi MyGliderStories! I would like to book an appointment.',
    `Name: ${form.name || '—'}`,
    `Service: ${form.service}`,
    `Gliders: ${gliders}`,
    `Preferred date: ${prettyDate(form.date) || 'flexible'}`,
    `Preferred time: ${timeSlotLabel(form.time)}`,
    `Remarks: ${form.notes.trim() || '—'}`,
    'Please confirm the slot on WhatsApp.',
  ]
    .filter(Boolean)
    .join('\n')
}
