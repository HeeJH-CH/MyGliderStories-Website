import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Arrow } from './ui'
import { waLink } from '../data/content'
import {
  addDays,
  buildBookingMessage,
  emptyBooking,
  foodOptions,
  serviceKind,
  serviceOptions,
  stayEstimate,
  stayNights,
  timeSlots,
  today,
  validateBooking,
  type BookingForm,
} from '../lib/booking'

const focusableSelector =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

type QuickBookProps = {
  open: boolean
  onClose: () => void
}

/** Open the booking panel from anywhere (header, hero, final call to action). */
export function openQuickBook() {
  window.dispatchEvent(new Event('mg:quickbook'))
}

export function QuickBook({ open, onClose }: QuickBookProps) {
  const [form, setForm] = useState<BookingForm>(emptyBooking)
  const [error, setError] = useState('')
  const panelRef = useRef<HTMLDivElement | null>(null)

  const minDate = useMemo(() => today(), [])
  const kind = serviceKind(form.service)
  const hotel = kind === 'hotel'
  const appointment = kind === 'appointment'
  const nights = hotel ? stayNights(form) : 0
  const estimate = hotel ? stayEstimate(form) : 0
  const checkOutMin = addDays(form.checkIn || minDate, 2)

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>('input, select, textarea')?.focus()
    }, 80)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((node) => node.offsetParent !== null)
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      window.clearTimeout(focusTimer)
      previouslyFocused?.focus?.()
    }
  }, [open, onClose])

  const message = useMemo(() => buildBookingMessage(form), [form])

  const update =
    (key: keyof BookingForm) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((current) => ({ ...current, [key]: event.target.value }))
      setError('')
    }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const problem = validateBooking(form)
    if (problem) {
      setError(problem)
      return
    }
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
    onClose()
  }

  if (!open) return null

  const copy: Record<typeof kind, { title: string; lede: string; action: string }> = {
    appointment: {
      title: 'Book a slot',
      lede: 'Pick a day and a window — we confirm on WhatsApp.',
      action: 'Send request on WhatsApp',
    },
    hotel: {
      title: 'Reserve a stay',
      lede: 'Choose the dates and the number of gliders — we confirm the stay on WhatsApp.',
      action: 'Send stay request',
    },
    pantry: {
      title: 'Order from the pantry',
      lede: 'Pantry orders are built in the pantry, so nothing is charged and no slot is needed here.',
      action: 'Send on WhatsApp',
    },
    enquiry: {
      title: 'Ask the studio',
      lede: 'Tell us what you need — we reply on WhatsApp.',
      action: 'Send on WhatsApp',
    },
  }

  return (
    <div className="quickbook" role="dialog" aria-modal="true" aria-labelledby="qb-title">
      <button type="button" className="quickbook__backdrop" onClick={onClose} aria-label="Close booking panel" tabIndex={-1} />
      <div className="quickbook__panel" ref={panelRef} tabIndex={-1}>
        <div className="quickbook__head">
          <div>
            <p className="eyebrow eyebrow--ink">
              <span className="eyebrow__dot" />
              Quick booking
            </p>
            <h2 id="qb-title">{copy[kind].title}</h2>
            <p>{copy[kind].lede}</p>
          </div>
          <button type="button" className="quickbook__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <form className="quickbook__form" onSubmit={submit} noValidate>
          <div className="quickbook__grid">
            <div className="field">
              <label htmlFor="qb-name">Your name *</label>
              <input id="qb-name" value={form.name} onChange={update('name')} placeholder="Aisyah" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="qb-service">What do you need?</label>
              <select id="qb-service" value={form.service} onChange={update('service')}>
                {serviceOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>

            {(appointment || hotel) && (
              <div className="field">
                <label htmlFor="qb-gliders">{hotel ? 'How many gliders staying? *' : 'How many gliders?'}</label>
                <input id="qb-gliders" type="number" min="1" max="12" value={form.gliders} onChange={update('gliders')} required={hotel} />
              </div>
            )}

            {hotel && (
              <>
                <div className="field">
                  <label htmlFor="qb-checkin">Check-in date *</label>
                  <input
                    id="qb-checkin"
                    type="date"
                    min={minDate}
                    value={form.checkIn}
                    onChange={update('checkIn')}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="qb-checkout">Check-out date *</label>
                  <input
                    id="qb-checkout"
                    type="date"
                    min={checkOutMin}
                    value={form.checkOut}
                    onChange={update('checkOut')}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="qb-time">Drop-off time</label>
                  <select id="qb-time" value={form.time} onChange={update('time')}>
                    {timeSlots.map((slot) => (
                      <option key={slot.value} value={slot.value}>
                        {slot.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="qb-food">Their food</label>
                  <select id="qb-food" value={form.food} onChange={update('food')}>
                    {foodOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field field--full">
                  <div className="stay-summary" aria-live="polite">
                    {nights > 0 ? (
                      <>
                        <span>Your stay</span>
                        <strong>
                          {nights} night{nights === 1 ? '' : 's'} · {form.gliders || '1'} glider
                          {Number(form.gliders) === 1 ? '' : 's'}
                        </strong>
                        <em>Estimated RM {estimate} — confirmed on WhatsApp</em>
                      </>
                    ) : (
                      <>
                        <span>Your stay</span>
                        <strong>Choose a check-in and check-out date</strong>
                        <em>Two-night minimum. The estimate appears here once the dates are set.</em>
                      </>
                    )}
                  </div>
                </div>
              </>
            )}

            {appointment && (
              <>
                <div className="field">
                  <label htmlFor="qb-date">Preferred date *</label>
                  <input
                    id="qb-date"
                    type="date"
                    min={minDate}
                    value={form.date}
                    onChange={update('date')}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="qb-time">Preferred time</label>
                  <select id="qb-time" value={form.time} onChange={update('time')}>
                    {timeSlots.map((slot) => (
                      <option key={slot.value} value={slot.value}>
                        {slot.label}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {kind === 'pantry' && (
              <div className="field field--full">
                <div className="stay-summary">
                  <span>Pantry orders</span>
                  <strong>Fine food is ordered from the pantry, not booked here.</strong>
                  <em>
                    Pick your tubs and packs, choose pickup or delivery, then send the finished order in
                    one message.{' '}
                    <Link to="/pantry" className="text-link" onClick={onClose}>
                      Open the pantry <Arrow />
                    </Link>
                  </em>
                </div>
              </div>
            )}

            <div className="field field--full">
              <label htmlFor="qb-notes">Remarks</label>
              <textarea
                id="qb-notes"
                value={form.notes}
                onChange={update('notes')}
                placeholder={
                  hotel
                    ? 'Their names, cage size, medication, flight dates…'
                    : kind === 'pantry'
                      ? 'What you usually feed, tub size, supplements…'
                      : kind === 'enquiry'
                        ? 'What would you like to ask?'
                        : 'Their names, age, diet, nervous around new people…'
                }
                rows={3}
              />
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="quickbook__foot">
            <button type="submit" className="btn btn--amber">
              {copy[kind].action} <Arrow />
            </button>
            <Link to="/book" className="text-link" onClick={onClose}>
              Full booking page <Arrow />
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
