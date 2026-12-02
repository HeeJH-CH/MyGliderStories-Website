import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { Sparkles } from '../components/Sparkles'
import { Arrow } from '../components/ui'
import { BRAND, waLink } from '../data/content'

const serviceOptions = [
  'Nail cutting (RM 12)',
  'Full grooming (RM 20)',
  'Hotel & boarding',
  'Pantry order',
  'Trade / pet shop enquiry',
  'Something else',
]

const timeSlots = ['Morning · 10am – 12pm', 'Afternoon · 1pm – 4pm', 'Evening · 6pm – 9pm', 'Any time works']

type FormState = {
  name: string
  phone: string
  service: string
  gliders: string
  date: string
  time: string
  notes: string
}

const emptyForm: FormState = {
  name: '',
  phone: '',
  service: serviceOptions[0],
  gliders: '1',
  date: '',
  time: timeSlots[0],
  notes: '',
}

export default function Book() {
  const [params] = useSearchParams()
  const [form, setForm] = useState<FormState>(() => ({
    ...emptyForm,
    service:
      params.get('service') === 'boarding'
        ? serviceOptions.find((option) => option === 'Hotel & boarding') ?? emptyForm.service
        : emptyForm.service,
  }))
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const today = useMemo(() => new Date().toISOString().split('T')[0], [])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

  const message = useMemo(() => {
    return [
      `Hi MyGliderStories! I would like to book an appointment.`,
      ``,
      `Name: ${form.name || '—'}`,
      `WhatsApp: ${form.phone || '—'}`,
      `Service: ${form.service}`,
      `Gliders: ${form.gliders || '1'}`,
      `Preferred date: ${form.date || 'flexible'}`,
      `Preferred time: ${form.time}`,
      form.notes ? `Notes: ${form.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  }, [form])

  const update = (key: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [key]: event.target.value }))
    setError('')
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please add your name and WhatsApp number so we can reply.')
      return
    }
    if (form.phone.replace(/\D/g, '').length < 8) {
      setError('That WhatsApp number looks short — please check it.')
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
            <span className="eyebrow__dot" />
            Appointments · Confirmed by WhatsApp
          </Reveal>
          <Reveal delay={60}>
            <h1>
              Let's find them
              <br />a quiet <em>slot.</em>
            </h1>
          </Reveal>
          <Reveal as="p" className="page-hero__lede" delay={140}>
            Tell us a little about your glider and when you are free. Nothing is charged here — we reply
            on WhatsApp to confirm the time, the rate and what to bring.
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
                <li>Hotel: 2-night minimum</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>What happens next</h3>
              <ul>
                <li>We confirm the slot and rate on WhatsApp</li>
                <li>We send parking notes and the studio gate code</li>
                <li>Bring their pouch — it helps them settle</li>
                <li>You leave with a care note and their weight</li>
              </ul>
            </div>
          </aside>

          {sent ? (
            <div className="sent">
              <span className="sent__mark" aria-hidden="true">
                ✓
              </span>
              <h2>Almost booked.</h2>
              <p>
                WhatsApp should have opened with your details ready to send. If it did not, copy the
                message below and send it to {BRAND.whatsappDisplay} — we will confirm your slot from
                there.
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
                <h2>Appointment request</h2>
                <p>Fields marked with an asterisk are all we really need. Everything else helps us prepare.</p>
              </div>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="name">Your name *</label>
                  <input id="name" name="name" value={form.name} onChange={update('name')} placeholder="Aisyah" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="phone">WhatsApp number *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    placeholder="012 345 6789"
                    autoComplete="tel"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="service">What do you need?</label>
                  <select id="service" name="service" value={form.service} onChange={update('service')}>
                    {serviceOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="gliders">How many gliders?</label>
                  <input id="gliders" name="gliders" type="number" min="1" max="12" value={form.gliders} onChange={update('gliders')} />
                </div>
                <div className="field">
                  <label htmlFor="date">Preferred date</label>
                  <input id="date" name="date" type="date" min={today} value={form.date} onChange={update('date')} />
                </div>
                <div className="field">
                  <label htmlFor="time">Preferred time</label>
                  <select id="time" name="time" value={form.time} onChange={update('time')}>
                    {timeSlots.map((slot) => (
                      <option key={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
                <div className="field field--full">
                  <label htmlFor="notes">Anything we should know?</label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={form.notes}
                    onChange={update('notes')}
                    placeholder="Their names, age, diet, nervous around new people, travelling dates…"
                    rows={4}
                  />
                </div>
              </div>

              {error && <p className="form-error">{error}</p>}

              <div className="form-foot">
                <button type="submit" className="btn btn--amber">
                  Send request on WhatsApp <Arrow />
                </button>
                <p>
                  This opens WhatsApp with your details filled in. Nothing is booked or charged until we
                  reply.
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
