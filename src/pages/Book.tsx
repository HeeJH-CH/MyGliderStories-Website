import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { Sparkles } from '../components/Sparkles'
import { Arrow } from '../components/ui'
import { BRAND, waLink } from '../data/content'
import { useLang } from '../lib/i18n'
import {
  HOTEL_SERVICE,
  addDays,
  buildBookingMessage,
  emptyBooking,
  foodOptions,
  serviceKind,
  serviceOptions,
  stayEstimate,
  stayNights,
  timeSlots,
  today as todayIso,
  validateBooking,
  type BookingForm,
  type BookingProblem,
} from '../lib/booking'

export default function Book() {
  const { t, say } = useLang()
  const [params] = useSearchParams()
  const [form, setForm] = useState<BookingForm>(() => ({
    ...emptyBooking,
    service: params.get('service') === 'boarding' ? HOTEL_SERVICE : emptyBooking.service,
  }))
  const [error, setError] = useState<BookingProblem>('')
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const minDate = useMemo(() => todayIso(), [])
  const kind = serviceKind(form.service)
  const hotel = kind === 'hotel'
  const appointment = kind === 'appointment'
  const pantry = kind === 'pantry'
  const nights = hotel ? stayNights(form) : 0
  const estimate = hotel ? stayEstimate(form) : 0
  const checkOutMin = addDays(form.checkIn || minDate, 2)

  const heading = hotel
    ? t.book.headingHotel
    : appointment
      ? t.book.headingAppointment
      : pantry
        ? t.book.headingPantry
        : t.book.headingOther
  const action = hotel
    ? t.book.actionHotel
    : appointment
      ? t.book.actionAppointment
      : t.book.actionOther
  const formLede = hotel
    ? t.book.formHotel
    : appointment
      ? t.book.formAppointment
      : pantry
        ? t.book.formPantry
        : t.book.formOther
  const sentBody = hotel
    ? t.book.sentBodyHotel
    : appointment
      ? t.book.sentBodyAppointment
      : t.book.sentBodyOther

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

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
    setError('')
    setSent(true)
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <section className="page-hero page-hero--book">
        <div className="shell page-hero__inner">
          <Reveal as="p" className="eyebrow" variant="fade">
            <span className="eyebrow__dot" /> {t.book.eyebrow}
          </Reveal>
          <Reveal delay={60}>
            <h1>
              {t.book.line1}
              <br />
              {t.book.line2} <em>{t.book.line3}</em>
            </h1>
          </Reveal>
          <Reveal as="p" className="page-hero__lede" delay={140}>
            {t.book.lede}
          </Reveal>
        </div>
        <Sparkles count={6} />
      </section>

      <section className="section book">
        <div className="shell book__grid">
          <aside className="book__aside">
            <div className="info-card info-card--amber">
              <h3>{t.book.fastest}</h3>
              <p>{t.book.fastestBody}</p>
              <a
                href={waLink('Hi MyGliderStories! I would like to book an appointment.')}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp {BRAND.whatsappDisplay} <Arrow />
              </a>
            </div>

            <div className="info-card">
              <h3>{t.book.hours}</h3>
              <p>{say(BRAND.hours)}</p>
              <p>{BRAND.address}</p>
              <a href={BRAND.mapsUrl} target="_blank" rel="noreferrer">
                {t.common.openMaps} <Arrow />
              </a>
              <ul>
                <li>{t.services.meta1}</li>
                <li>{say(serviceOptions[1].label)}</li>
                <li>{t.boarding.eyebrow}</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>{t.book.next}</h3>
              <ul>
                <li>{t.book.next1}</li>
                <li>{t.book.next2}</li>
                <li>{t.book.next3}</li>
                <li>{t.book.next4}</li>
              </ul>
            </div>
          </aside>

          {sent ? (
            <div className="sent">
              <span className="sent__mark" aria-hidden="true">
                ✓
              </span>
              <h2>{t.book.sentTitle}</h2>
              <p>{sentBody}</p>
              <div className="sent__preview">{message}</div>
              <div className="sent__actions">
                <a className="btn btn--amber" href={waLink(message)} target="_blank" rel="noreferrer">
                  {t.common.openWhatsApp} <Arrow />
                </a>
                <button type="button" className="btn btn--outline-dark" onClick={copy}>
                  {copied ? t.common.copied : t.common.copyMessage}
                </button>
                <button type="button" className="text-link" onClick={() => setSent(false)}>
                  {t.common.editDetails}
                </button>
              </div>
            </div>
          ) : (
            <form className="book__form" onSubmit={submit} noValidate>
              <div className="form-head">
                <h2>{heading}</h2>
                <p>{formLede}</p>
              </div>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="name">{t.book.name} *</label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={update('name')}
                    placeholder={t.quick.namePlaceholder}
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="service">{t.book.service}</label>
                  <select id="service" name="service" value={form.service} onChange={update('service')}>
                    {serviceOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {say(option.label)}
                      </option>
                    ))}
                  </select>
                </div>
                {(hotel || appointment) && (
                  <div className="field">
                    <label htmlFor="gliders">
                      {hotel ? `${t.book.glidersHotel} *` : t.book.gliders}
                    </label>
                    <input
                      id="gliders"
                      name="gliders"
                      type="number"
                      min="1"
                      max="12"
                      value={form.gliders}
                      onChange={update('gliders')}
                      required={hotel}
                    />
                  </div>
                )}

                {hotel ? (
                  <>
                    <div className="field">
                      <label htmlFor="checkin">{t.book.checkIn} *</label>
                      <input
                        id="checkin"
                        name="checkin"
                        type="date"
                        min={minDate}
                        value={form.checkIn}
                        onChange={update('checkIn')}
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="checkout">{t.book.checkOut} *</label>
                      <input
                        id="checkout"
                        name="checkout"
                        type="date"
                        min={checkOutMin}
                        value={form.checkOut}
                        onChange={update('checkOut')}
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="time">{t.book.dropOff}</label>
                      <select id="time" name="time" value={form.time} onChange={update('time')}>
                        {timeSlots.map((slot) => (
                          <option key={slot.value} value={slot.value}>
                            {say(slot.label)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="food">{t.book.food}</label>
                      <select id="food" name="food" value={form.food} onChange={update('food')}>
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
                            <span>{t.book.stay}</span>
                            <strong>
                              {nights} {nights === 1 ? t.book.staySummary : t.book.nights} ·{' '}
                              {form.gliders || '1'}{' '}
                              {Number(form.gliders) === 1 ? t.book.glider : t.book.glidersWord}
                            </strong>
                            <em>
                              {t.book.estimate} RM {estimate} — {t.book.confirmRate}
                            </em>
                          </>
                        ) : (
                          <>
                            <span>{t.book.stay}</span>
                            <strong>{t.book.chooseDates}</strong>
                            <em>{t.book.twoNightNote}</em>
                          </>
                        )}
                      </div>
                    </div>
                  </>
                ) : appointment ? (
                  <>
                    <div className="field">
                      <label htmlFor="date">{t.book.preferredDate} *</label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        min={minDate}
                        value={form.date}
                        onChange={update('date')}
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="time">{t.book.preferredTime}</label>
                      <select id="time" name="time" value={form.time} onChange={update('time')}>
                        {timeSlots.map((slot) => (
                          <option key={slot.value} value={slot.value}>
                            {say(slot.label)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                ) : pantry ? (
                  <div className="field field--full">
                    <div className="stay-summary">
                      <span>{t.book.pantryNoteTitle}</span>
                      <strong>{t.book.pantryNote}</strong>
                      <em>
                        {t.book.pantryNoteBody}{' '}
                        <Link to="/pantry" className="text-link">
                          {t.book.openPantry} <Arrow />
                        </Link>
                      </em>
                    </div>
                  </div>
                ) : null}

                <div className="field field--full">
                  <label htmlFor="notes">{t.book.notes}</label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={form.notes}
                    onChange={update('notes')}
                    placeholder={hotel ? t.book.notesHotel : t.book.notesOther}
                    rows={4}
                  />
                </div>
              </div>

              {error && <p className="form-error">{t.errors[error]}</p>}

              <div className="form-foot">
                <button type="submit" className="btn btn--amber">
                  {action} <Arrow />
                </button>
                <p>{t.book.formFoot}</p>
              </div>
            </form>
          )}
        </div>
      </section>

      <section className="mini-cta">
        <div className="shell mini-cta__inner">
          <div>
            <h2>{t.book.ctaTitle}</h2>
            <p>{t.book.ctaBody}</p>
          </div>
          <a
            className="btn"
            href={waLink('Hi MyGliderStories! I have a question about my glider.')}
            target="_blank"
            rel="noreferrer"
          >
            {t.book.ctaButton} <Arrow />
          </a>
        </div>
      </section>
    </>
  )
}
