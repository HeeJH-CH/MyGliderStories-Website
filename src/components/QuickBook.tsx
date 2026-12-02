import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Arrow } from './ui'
import { waLink } from '../data/content'

const serviceOptions = [
  'Nail cutting (RM 12)',
  'Full grooming (RM 20)',
  'Hotel & boarding',
  'Pantry order',
  'Trade / pet shop enquiry',
  'Something else',
]

const timeSlots = ['Morning · 10am – 12pm', 'Afternoon · 1pm – 4pm', 'Evening · 6pm – 9pm', 'Any time works']

const focusableSelector =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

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

type QuickBookProps = {
  open: boolean
  onClose: () => void
}

/** Open the booking panel from anywhere (header, hero, final call to action). */
export function openQuickBook() {
  window.dispatchEvent(new Event('mg:quickbook'))
}

export function QuickBook({ open, onClose }: QuickBookProps) {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [error, setError] = useState('')
  const panelRef = useRef<HTMLDivElement | null>(null)

  const today = useMemo(() => new Date().toISOString().split('T')[0], [])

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
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
    onClose()
  }

  if (!open) return null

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
            <h2 id="qb-title">Book a slot</h2>
            <p>Pick a date and time — we confirm on WhatsApp.</p>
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
              <label htmlFor="qb-phone">WhatsApp number *</label>
              <input id="qb-phone" type="tel" value={form.phone} onChange={update('phone')} placeholder="012 345 6789" autoComplete="tel" required />
            </div>
            <div className="field">
              <label htmlFor="qb-service">What do you need?</label>
              <select id="qb-service" value={form.service} onChange={update('service')}>
                {serviceOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="qb-gliders">How many gliders?</label>
              <input id="qb-gliders" type="number" min="1" max="12" value={form.gliders} onChange={update('gliders')} />
            </div>
            <div className="field">
              <label htmlFor="qb-date">Preferred date</label>
              <input id="qb-date" type="date" min={today} value={form.date} onChange={update('date')} />
            </div>
            <div className="field">
              <label htmlFor="qb-time">Preferred time</label>
              <select id="qb-time" value={form.time} onChange={update('time')}>
                {timeSlots.map((slot) => (
                  <option key={slot}>{slot}</option>
                ))}
              </select>
            </div>
            <div className="field field--full">
              <label htmlFor="qb-notes">Anything we should know?</label>
              <textarea id="qb-notes" value={form.notes} onChange={update('notes')} placeholder="Their names, diet, travel dates…" rows={3} />
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="quickbook__foot">
            <button type="submit" className="btn btn--amber">
              Send on WhatsApp <Arrow />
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
