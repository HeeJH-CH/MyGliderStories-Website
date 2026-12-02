import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { Sparkles } from '../components/Sparkles'
import { Arrow } from '../components/ui'
import { BRAND, waLink } from '../data/content'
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
} from '../lib/booking'

export default function Book() {
  const [params] = useSearchParams()
  const [form, setForm] = useState<BookingForm>(() => ({
    ...emptyBooking,
    service: params.get('service') === 'boarding' ? HOTEL_SERVICE : emptyBooking.service,
  }))
  const [error, setError] = useState('')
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
    ? 'Hotel stay request'
    : appointment
      ? 'Appointment request'
      : pantry
        ? 'Pantry order'
        : 'Message the studio'
  const action = hotel
    ? 'Send stay request on WhatsApp'
    : appointment
      ? 'Send request on WhatsApp'
      : 'Send on WhatsApp'

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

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
            <span className="eyebrow__dot" /> Appointments · Confirmed by WhatsApp
          </Reveal>
          <Reveal delay={60}>
            <h1>
              Let's find them
              <br />a quiet <em>slot.</em>
            </h1>
          </Reveal>
          <Reveal as="p" className="page-hero__lede" delay={140}>
            Tell us what they need and when you are free. For hotel stays, add the check-in and check-out
            dates and how many gliders are coming. Nothing is paid here — the request goes straight to
            WhatsApp, where we confirm the date, the stay and the rate.
          </Reveal>
        </div>
        <Sparkles count={6} />
      </section>

      <section className="section book">
        <div className="shell book__grid">
          <aside className="book__aside">
            <div className="info-card info-card--amber">
              <h3>Fastest way to reach us</h3>
              <p>A real person replies, usually within a few hours during opening hours.</p>
              <a href={waLink('Hi MyGliderStories! I would like to book an appointment.')} target="_blank" rel="noreferrer">
                WhatsApp {BRAND.whatsappDisplay} <Arrow />
              </a>
            </div>

            <div className="info-card">
              <h3>Opening hours</h3>
              <p>{BRAND.hours}</p>
              <p>{BRAND.address}</p>
              <a href={BRAND.mapsUrl} target="_blank" rel="noreferrer">
                Open in Google Maps <Arrow />
              </a>
              <ul>
                <li>Appointments only — no walk-ins</li>
                <li>Grooming: about 20 minutes</li>
                <li>Hotel: 2-night minimum, dates confirmed on WhatsApp</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>What happens next</h3>
              <ul>
                <li>Your details open in WhatsApp, ready to send</li>
                <li>We reply there to confirm the date, the stay and the rate</li>
                <li>We send parking notes and the studio gate code</li>
                <li>Bring their pouch — it helps them settle</li>
              </ul>
            </div>
          </aside>

          {sent ? (
            <div className="sent">
              <span className="sent__mark" aria-hidden="true">
                ✓
              </span>
              <h2>One last step on WhatsApp.</h2>
              <p>
                WhatsApp should have opened with your details ready to send. Send it to{' '}
                {BRAND.whatsappDisplay} and we will reply{' '}
                {hotel ? 'to confirm availability for your dates' : appointment ? 'to confirm your slot' : 'in the chat'}.
                If nothing opened, copy the message below.
              </p>
              <div className="sent__preview">{message}</div>
              <div className="sent__actions">
                <a className="btn btn--amber" href={waLink(message)} target="_blank" rel="noreferrer">
                  Open WhatsApp <Arrow />
                </a>
                <button type="button" className="btn btn--outline-dark" onClick={copy}>
                  {copied ? 'Copied ✓' : 'Copy message'}
                </button>
                <button type="button" className="text-link" onClick={() => setSent(false)}>
                  Edit details
                </button>
              </div>
            </div>
          ) : (
            <form className="book__form" onSubmit={submit} noValidate>
              <div className="form-head">
                <h2>{heading}</h2>
                <p>
                  {hotel
                    ? 'Tell us the dates, how many gliders are staying and who is eating what. We confirm availability on WhatsApp — no online payment.'
                    : appointment
                      ? 'Choose a day and a window, and add as much detail as you like. We confirm the slot on WhatsApp.'
                      : pantry
                        ? 'Pantry food is priced per tub and pack, so it is ordered from the pantry rather than booked here. Build the list there and send it in one message.'
                        : 'Tell us what you need and we will reply on WhatsApp. No appointment is booked by this form.'}
                </p>
              </div>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="name">Your name *</label>
                  <input id="name" name="name" value={form.name} onChange={update('name')} placeholder="Aisyah" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="service">What do you need?</label>
                  <select id="service" name="service" value={form.service} onChange={update('service')}>
                    {serviceOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
                {(hotel || appointment) && (
                  <div className="field">
                    <label htmlFor="gliders">{hotel ? 'How many gliders staying? *' : 'How many gliders?'}</label>
                    <input id="gliders" name="gliders" type="number" min="1" max="12" value={form.gliders} onChange={update('gliders')} required={hotel} />
                  </div>
                )}

                {hotel ? (
                  <>
                    <div className="field">
                      <label htmlFor="checkin">Check-in date *</label>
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
                      <label htmlFor="checkout">Check-out date *</label>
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
                      <label htmlFor="time">Drop-off time</label>
                      <select id="time" name="time" value={form.time} onChange={update('time')}>
                        {timeSlots.map((slot) => (
                          <option key={slot.value} value={slot.value}>
                            {slot.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="food">Their food</label>
                      <select id="food" name="food" value={form.food} onChange={update('food')}>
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
                            <em>Estimated RM {estimate} — we confirm the final rate on WhatsApp</em>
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
                ) : appointment ? (
                  <>
                    <div className="field">
                      <label htmlFor="date">Preferred date *</label>
                      <input id="date" name="date" type="date" min={minDate} value={form.date} onChange={update('date')} required />
                    </div>
                    <div className="field">
                      <label htmlFor="time">Preferred time</label>
                      <select id="time" name="time" value={form.time} onChange={update('time')}>
                        {timeSlots.map((slot) => (
                          <option key={slot.value} value={slot.value}>
                            {slot.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                ) : pantry ? (
                  <div className="field field--full">
                    <div className="stay-summary">
                      <span>Pantry orders</span>
                      <strong>Order the food from the pantry instead.</strong>
                      <em>
                        Pick your tubs and packs, choose pickup or delivery, and send the finished order
                        in one message.{' '}
                        <Link to="/pantry" className="text-link">
                          Open the pantry <Arrow />
                        </Link>
                      </em>
                    </div>
                  </div>
                ) : null}

                <div className="field field--full">
                  <label htmlFor="notes">Remarks</label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={form.notes}
                    onChange={update('notes')}
                    placeholder={
                      hotel
                        ? 'Their names, cage size, medication, flight dates…'
                        : 'Their names, age, diet, nervous around new people, travelling dates…'
                    }
                    rows={4}
                  />
                </div>
              </div>

              {error && <p className="form-error">{error}</p>}

              <div className="form-foot">
                <button type="submit" className="btn btn--amber">
                  {action} <Arrow />
                </button>
                <p>
                  Opens WhatsApp with your details filled in. Nothing is booked or charged here — we
                  confirm everything in the chat.
                </p>
              </div>
            </form>
          )}
        </div>
      </section>

      <section className="mini-cta">
        <div className="shell mini-cta__inner">
          <div>
            <h2>Not ready to book?</h2>
            <p>Send a photo and a question instead. Advice is free, and we will tell you honestly if you need a vet.</p>
          </div>
          <a className="btn" href={waLink('Hi MyGliderStories! I have a question about my glider.')} target="_blank" rel="noreferrer">
            Message us <Arrow />
          </a>
        </div>
      </section>
    </>
  )
}
