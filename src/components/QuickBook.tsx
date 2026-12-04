import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Arrow } from './ui'
import { waLink } from '../data/content'
import { useLang } from '../lib/i18n'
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
  type BookingProblem,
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
  const { t, say } = useLang()
  const [form, setForm] = useState<BookingForm>(emptyBooking)
  const [error, setError] = useState<BookingProblem>('')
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
      setForm((current) => ({ ...current, [key]: event.target.value }) as BookingForm)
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

  const copy = {
    appointment: {
      title: t.quick.titleAppointment,
      lede: t.quick.ledeAppointment,
      action: t.quick.actionAppointment,
    },
    hotel: {
      title: t.quick.titleHotel,
      lede: t.quick.ledeHotel,
      action: t.quick.actionHotel,
    },
    pantry: {
      title: t.quick.titlePantry,
      lede: t.quick.ledePantry,
      action: t.quick.actionPantry,
    },
    enquiry: {
      title: t.quick.titleEnquiry,
      lede: t.quick.ledeEnquiry,
      action: t.quick.actionEnquiry,
    },
  }[kind]

  return (
    <div className="quickbook" role="dialog" aria-modal="true" aria-labelledby="qb-title">
      <button
        type="button"
        className="quickbook__backdrop"
        onClick={onClose}
        aria-label={t.quick.closePanel}
        tabIndex={-1}
      />
      <div className="quickbook__panel" ref={panelRef} tabIndex={-1}>
        <div className="quickbook__head">
          <div>
            <p className="eyebrow eyebrow--ink">
              <span className="eyebrow__dot" />
              {t.quick.eyebrow}
            </p>
            <h2 id="qb-title">{copy.title}</h2>
            <p>{copy.lede}</p>
          </div>
          <button type="button" className="quickbook__close" onClick={onClose} aria-label={t.common.close}>
            ×
          </button>
        </div>

        <form className="quickbook__form" onSubmit={submit} noValidate>
          <div className="quickbook__grid">
            <div className="field">
              <label htmlFor="qb-name">{t.quick.name} *</label>
              <input
                id="qb-name"
                value={form.name}
                onChange={update('name')}
                placeholder={t.quick.namePlaceholder}
                autoComplete="name"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="qb-service">{t.quick.service}</label>
              <select id="qb-service" value={form.service} onChange={update('service')}>
                {serviceOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {say(option.label)}
                  </option>
                ))}
              </select>
            </div>

            {(appointment || hotel) && (
              <div className="field">
                <label htmlFor="qb-gliders">
                  {hotel ? `${t.quick.glidersHotel} *` : t.quick.gliders}
                </label>
                <input
                  id="qb-gliders"
                  type="number"
                  min="1"
                  max="12"
                  value={form.gliders}
                  onChange={update('gliders')}
                  required={hotel}
                />
              </div>
            )}

            {hotel && (
              <>
                <div className="field">
                  <label htmlFor="qb-checkin">{t.quick.checkIn} *</label>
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
                  <label htmlFor="qb-checkout">{t.quick.checkOut} *</label>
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
                  <label htmlFor="qb-time">{t.quick.dropOff}</label>
                  <select id="qb-time" value={form.time} onChange={update('time')}>
                    {timeSlots.map((slot) => (
                      <option key={slot.value} value={slot.value}>
                        {say(slot.label)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="qb-food">{t.quick.food}</label>
                  <select id="qb-food" value={form.food} onChange={update('food')}>
                    {foodOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {say(option.label)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field field--full">
                  <div className="stay-summary" aria-live="polite">
                    {nights > 0 ? (
                      <>
                        <span>{t.quick.stay}</span>
                        <strong>
                          {nights} {nights === 1 ? t.quick.night : t.quick.nights} ·{' '}
                          {form.gliders || '1'}{' '}
                          {Number(form.gliders) === 1 ? t.quick.guests : t.quick.guestsPlural}
                        </strong>
                        <em>
                          {t.quick.estimate} RM {estimate} — {t.quick.confirmOnWhatsApp}
                        </em>
                      </>
                    ) : (
                      <>
                        <span>{t.quick.stay}</span>
                        <strong>{t.quick.chooseDates}</strong>
                        <em>{t.quick.twoNightNote}</em>
                      </>
                    )}
                  </div>
                </div>
              </>
            )}

            {appointment && (
              <>
                <div className="field">
                  <label htmlFor="qb-date">{t.quick.preferredDate} *</label>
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
                  <label htmlFor="qb-time">{t.quick.preferredTime}</label>
                  <select id="qb-time" value={form.time} onChange={update('time')}>
                    {timeSlots.map((slot) => (
                      <option key={slot.value} value={slot.value}>
                        {say(slot.label)}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {kind === 'pantry' && (
              <div className="field field--full">
                <div className="stay-summary">
                  <span>{t.quick.pantryTitle}</span>
                  <strong>{t.quick.pantryStrong}</strong>
                  <em>
                    {t.quick.pantryBody}{' '}
                    <Link to="/pantry" className="text-link" onClick={onClose}>
                      {t.quick.openPantry} <Arrow />
                    </Link>
                  </em>
                </div>
              </div>
            )}

            <div className="field field--full">
              <label htmlFor="qb-notes">{t.quick.notes}</label>
              <textarea
                id="qb-notes"
                value={form.notes}
                onChange={update('notes')}
                placeholder={
                  hotel
                    ? t.quick.notesHotel
                    : kind === 'pantry'
                      ? t.quick.notesPantry
                      : kind === 'enquiry'
                        ? t.quick.notesEnquiry
                        : t.quick.notesAppointment
                }
                rows={3}
              />
            </div>
          </div>

          {error && <p className="form-error">{t.errors[error]}</p>}

          <div className="quickbook__foot">
            <button type="submit" className="btn btn--amber">
              {copy.action} <Arrow />
            </button>
            <Link to="/book" className="text-link" onClick={onClose}>
              {t.quick.fullPage} <Arrow />
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
