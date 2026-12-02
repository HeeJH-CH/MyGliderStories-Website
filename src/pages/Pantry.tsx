import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { Arrow } from '../components/ui'
import { Reveal } from '../components/Reveal'
import { Sparkles } from '../components/Sparkles'
import { BRAND, products, waLink } from '../data/content'
import {
  buildOrderMessage,
  cartCount,
  cartTotal,
  detailLines,
  emptyDetails,
  formatOrderWhen,
  fulfilmentOptions,
  lineKey,
  loadLines,
  orderDayOptions,
  orderTimeOptions,
  saveLines,
  validateOrder,
  type OrderDetails,
  type OrderLine,
} from '../lib/order'

const categories = ['All', 'Main food', 'Meatballs'] as const

type Step = 'cart' | 'review' | 'sent'

export default function Pantry() {
  const [lines, setLines] = useState<OrderLine[]>(loadLines)
  const [picked, setPicked] = useState<Record<string, Record<string, string>>>(() =>
    Object.fromEntries(
      products.map((product) => [
        product.id,
        Object.fromEntries(product.groups.map((group) => [group.key, group.choices[0].id])),
      ]),
    ),
  )
  const [extras, setExtras] = useState<Record<string, string[]>>(() =>
    Object.fromEntries(products.map((product) => [product.id, []])),
  )
  const [category, setCategory] = useState<(typeof categories)[number]>('All')
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<Step>('cart')
  const [details, setDetails] = useState<OrderDetails>(emptyDetails)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [added, setAdded] = useState('')

  const drawerRef = useRef<HTMLElement>(null)

  const items = useMemo(() => detailLines(lines), [lines])
  const count = cartCount(lines)
  const total = cartTotal(items)
  const days = useMemo(
    () =>
      orderDayOptions(10).map((day) => ({
        ...day,
        disabled: orderTimeOptions(day.value).length === 0,
      })),
    [open],
  )
  const times = useMemo(() => orderTimeOptions(details.date), [details.date, open])
  const chosenDay = days.find((day) => day.value === details.date)
  const chosenTime = times.find((time) => time.value === details.time)
  const filtered =
    category === 'All' ? products : products.filter((product) => product.category === category)

  useEffect(() => {
    saveLines(lines)
  }, [lines])

  useEffect(() => {
    if (!added) return
    const timer = window.setTimeout(() => setAdded(''), 1600)
    return () => window.clearTimeout(timer)
  }, [added])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

  useEffect(() => {
    document.body.classList.toggle('drawer-open', open)
    return () => document.body.classList.remove('drawer-open')
  }, [open])

  useEffect(() => {
    if (!open) return
    drawerRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Each time the panel opens, start at the cart unless a review/sent step is still showing.
  useEffect(() => {
    if (open && step !== 'cart') setStep('cart')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const updateDetails =
    (key: keyof OrderDetails) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setDetails((current) => ({ ...current, [key]: event.target.value }))
      setError('')
    }

  const chooseDay = (date: string) => {
    setDetails((current) => {
      const options = orderTimeOptions(date)
      const time = options.some((option) => option.value === current.time)
        ? current.time
        : (options[0]?.value ?? '')
      return { ...current, date, time }
    })
    setError('')
  }

  const choose = (productId: string, groupKey: string, choiceId: string) => {
    setPicked((current) => ({
      ...current,
      [productId]: { ...current[productId], [groupKey]: choiceId },
    }))
  }

  const toggleExtra = (productId: string, extraId: string) => {
    setExtras((current) => {
      const chosen = current[productId] ?? []
      return {
        ...current,
        [productId]: chosen.includes(extraId)
          ? chosen.filter((id) => id !== extraId)
          : [...chosen, extraId],
      }
    })
  }

  const add = (productId: string, variantId: string, addons: string[] = []) => {
    const key = lineKey(productId, variantId, addons)
    setAdded(key)
    setLines((current) => {
      const found = current.find(
        (line) => lineKey(line.productId, line.variantId, line.addons) === key,
      )
      if (found) {
        return current.map((line) =>
          lineKey(line.productId, line.variantId, line.addons) === key
            ? { ...line, qty: line.qty + 1 }
            : line,
        )
      }
      return [...current, { productId, variantId, qty: 1, addons }]
    })
  }

  const changeQty = (key: string, delta: number) => {
    setLines((current) =>
      current
        .map((line) =>
          lineKey(line.productId, line.variantId, line.addons) === key
            ? { ...line, qty: Math.max(0, line.qty + delta) }
            : line,
        )
        .filter((line) => line.qty > 0),
    )
  }

  const openDrawer = () => {
    setStep('cart')
    setError('')
    setOpen(true)
  }

  const review = () => {
    const problem = validateOrder(details, items)
    if (problem) {
      setError(problem)
      return
    }
    setError('')
    setStep('review')
  }

  const confirm = () => {
    const problem = validateOrder(details, items)
    if (problem) {
      setError(problem)
      setStep('cart')
      return
    }
    const text = buildOrderMessage(items, details)
    setMessage(text)
    setError('')
    setStep('sent')
    setLines([])
    window.open(waLink(text), '_blank', 'noopener,noreferrer')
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
      <section className="page-hero page-hero--pantry">
        <div className="shell page-hero__inner">
          <Reveal as="p" className="eyebrow" variant="fade">
            <span className="eyebrow__dot" />
            The pantry · Small batches
          </Reveal>
          <Reveal delay={60}>
            <h1>
              Food for the
              <br />
              hours they are <em>awake.</em>
            </h1>
          </Reveal>
          <Reveal as="p" className="page-hero__lede" delay={140}>
            Main food in two series — basic fruit and veg, or with chicken — plus chicken meatballs in three
            flavours. Build your order, tell us pickup or delivery, and send it to WhatsApp to confirm.
          </Reveal>
          <Reveal className="page-hero__meta" delay={200}>
            <span>From RM 8</span>
            <span>·</span>
            <span>Made weekly in small batches</span>
            <span>·</span>
            <span>No online payment</span>
          </Reveal>
        </div>
        <div className="page-hero__orb page-hero__orb--3" aria-hidden="true" />
        <Sparkles count={6} />
      </section>

      <section className="section pantry-shop">
        <div className="shell">
          <div className="shop-bar">
            <div className="shop-filters" role="tablist" aria-label="Product categories">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={category === item}
                  className={`chip ${category === item ? 'is-active' : ''}`}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <button type="button" className={`order-pill ${count > 0 ? 'has-items' : ''}`} onClick={openDrawer}>
              Your order
              <span key={count}>{count}</span>
              {count > 0 && <strong>RM {total}</strong>}
            </button>
            <p className="sr-only" aria-live="polite">
              {count === 0
                ? 'Your order is empty.'
                : `${count} item${count === 1 ? '' : 's'} in your order, RM ${total}.`}
            </p>
          </div>

          <div className="shop-grid">
            {filtered.map((product, index) => {
              const chosen = picked[product.id] ?? {}
              const selected =
                product.variants.find((variant) =>
                  Object.entries(variant.options).every(([key, value]) => chosen[key] === value),
                ) ?? product.variants[0]
              const chosenExtras = extras[product.id] ?? []
              const selectedAddons = product.addons?.choices.filter((choice) =>
                chosenExtras.includes(choice.id),
              ) ?? []
              const price = (product.addons?.price ?? 0) * selectedAddons.length + selected.price
              const currentKey = lineKey(product.id, selected.id, chosenExtras)
              return (
                <Reveal key={product.id} delay={(index % 3) * 70} className="shop-card">
                  <div className="shop-card__media">
                    <img src={product.image} alt={product.imageAlt} loading="lazy" />
                    {product.badge && <span className="badge">{product.badge}</span>}
                    <span className="shop-card__cat">{product.category}</span>
                  </div>
                  <div className="shop-card__body">
                    <div className="shop-card__title">
                      <h3>{product.name}</h3>
                      <span>{selected.detail}</span>
                    </div>
                    <p>{product.blurb}</p>
                    {product.groups.map((group) => (
                      <div className="shop-card__option" key={group.key}>
                        <span className="shop-card__option-label">{group.label}</span>
                        <div
                          className="shop-card__variants"
                          role="group"
                          aria-label={`${product.name} ${group.label.toLowerCase()}`}
                        >
                          {group.choices.map((choice) => (
                            <button
                              key={choice.id}
                              type="button"
                              className={`variant ${chosen[group.key] === choice.id ? 'is-active' : ''}`}
                              aria-pressed={chosen[group.key] === choice.id}
                              title={choice.note}
                              onClick={() => choose(product.id, group.key, choice.id)}
                            >
                              {choice.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                    {product.addons && (
                      <div className="shop-card__option">
                        <span className="shop-card__option-label">
                          {product.addons.label} · RM {product.addons.price} each
                        </span>
                        <div
                          className="shop-card__variants"
                          role="group"
                          aria-label={`${product.name} supplements`}
                        >
                          {product.addons.choices.map((choice) => (
                            <button
                              key={choice.id}
                              type="button"
                              className={`variant ${chosenExtras.includes(choice.id) ? 'is-active' : ''}`}
                              aria-pressed={chosenExtras.includes(choice.id)}
                              title={choice.note}
                              onClick={() => toggleExtra(product.id, choice.id)}
                            >
                              + {choice.label}
                            </button>
                          ))}
                        </div>
                        <span className="shop-card__option-hint">
                          {selectedAddons.length > 0
                            ? `Mixed into this batch: ${selectedAddons.map((addon) => addon.label).join(', ')}`
                            : 'Nothing selected — the plain recipe.'}
                        </span>
                      </div>
                    )}
                    {product.note && <p className="shop-card__note">{product.note}</p>}
                    <div className="shop-card__foot">
                      <strong>RM {price}</strong>
                      <button
                        type="button"
                        className={`add-btn ${added === currentKey ? 'is-added' : ''}`}
                        onClick={() => add(product.id, selected.id, chosenExtras)}
                      >
                        {added === currentKey ? (
                          <>
                            Added <span aria-hidden="true">✓</span>
                          </>
                        ) : (
                          <>
                            Add <span aria-hidden="true">+</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div className="pantry-notes">
            <div>
              <span className="pantry-notes__icon" aria-hidden="true">✦</span>
              <h3>Free portion guide</h3>
              <p>Every first order comes with a printed guide to amounts, timing and thawing.</p>
            </div>
            <div>
              <span className="pantry-notes__icon" aria-hidden="true">✦</span>
              <h3>Fresh, not dusty</h3>
              <p>We pack in small batches and date every tub. Ask us for the pack date any time.</p>
            </div>
            <div>
              <span className="pantry-notes__icon" aria-hidden="true">✦</span>
              <h3>Made to their taste</h3>
              <p>
                Calcium, multivitamin or Ensure can be mixed into the batch, and extra fruit or veg is
                RM 5. Tell us what they leave behind and we will adjust.
              </p>
            </div>
          </div>

          <div className="shop-trade">
            <div>
              <h3>Run a pet shop?</h3>
              <p>
                Stock the pantry at trade rates, with no minimum order and restock reminders. Our food is
                also carried at Pet Tales and 7th Avenue Veterinary Clinic.
              </p>
            </div>
            <a
              className="btn btn--outline-dark"
              href={waLink('Hi MyGliderStories! I would like pantry trade rates. My shop:')}
              target="_blank"
              rel="noreferrer"
            >
              Trade enquiry <Arrow />
            </a>
          </div>
        </div>
      </section>

      {createPortal(
        <>
          <div className={`drawer-backdrop ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden={!open} />
          <aside
        className={`drawer ${open ? 'is-open' : ''}`}
        aria-label="Your order"
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        ref={drawerRef}
      >
        <div className="drawer__head">
          <div>
            <span className="eyebrow__dot" />
            <h2>{step === 'review' ? 'Check your order' : step === 'sent' ? 'Send on WhatsApp' : 'Your order'}</h2>
          </div>
          <button type="button" className="drawer__close" onClick={() => setOpen(false)} aria-label="Close order">
            <span />
            <span />
          </button>
        </div>

        {step === 'sent' ? (
          <div className="drawer__sent">
            <span className="sent__mark" aria-hidden="true">✓</span>
            <h3>One last step on WhatsApp.</h3>
            <p>
              WhatsApp should have opened with your order ready to send. Press send in the chat and we will
              confirm stock, the {details.fulfilment === 'delivery' ? 'delivery fee and slot' : 'pickup time'}.
            </p>
            <div className="sent__preview">{message}</div>
            <div className="drawer__sent-actions">
              <a className="btn btn--amber btn--full" href={waLink(message)} target="_blank" rel="noreferrer">
                Open WhatsApp <Arrow />
              </a>
              <button type="button" className="btn btn--outline-dark btn--full" onClick={copy}>
                {copied ? 'Copied ✓' : 'Copy order message'}
              </button>
              <button type="button" className="text-link" onClick={() => setOpen(false)}>
                Back to the pantry <Arrow />
              </button>
            </div>
            <a className="drawer__call" href={`tel:+${BRAND.whatsapp}`}>
              Or call {BRAND.whatsappDisplay}
            </a>
          </div>
        ) : items.length === 0 ? (
          <div className="drawer__empty">
            <p>Nothing here yet.</p>
            <span>Add a tub or a pack and we will build the order for you.</span>
            <button type="button" className="text-link" onClick={() => setOpen(false)}>
              Back to the pantry <Arrow />
            </button>
          </div>
        ) : step === 'review' ? (
          <>
            <div className="drawer__body">
              <ul className="review-list">
                {items.map((item) => (
                  <li key={item.key}>
                    <span>
                      {item.product.name} · {item.label} × {item.qty}
                    </span>
                    <strong>RM {item.price * item.qty}</strong>
                  </li>
                ))}
              </ul>
              <div className="review-block">
                <span>Collect or deliver</span>
                <strong>
                  {details.fulfilment === 'delivery' ? 'Delivery' : 'Pickup at the studio'}
                </strong>
                {details.fulfilment === 'delivery' && <p>{details.address}</p>}
                {details.date && details.time && (
                  <p>Preferred: {formatOrderWhen(details.date, details.time)}</p>
                )}
              </div>
              <div className="review-block">
                <span>Contact</span>
                <strong>{details.name}</strong>
                <p>Remarks: {details.notes.trim() || '—'}</p>
              </div>
              {error && <p className="form-error">{error}</p>}
            </div>
            <div className="drawer__foot">
              <div className="drawer__total">
                <span>Subtotal</span>
                <strong>RM {total}</strong>
              </div>
              <p>
                Nothing is charged here. Sending opens WhatsApp with this order, and we confirm stock,
                {details.fulfilment === 'delivery' ? ' the delivery fee and' : ''} the rate in the chat.
              </p>
              <button type="button" className="btn btn--amber btn--full" onClick={confirm}>
                Confirm &amp; send on WhatsApp <Arrow />
              </button>
              <button type="button" className="drawer__back" onClick={() => setStep('cart')}>
                Edit order details
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="drawer__body">
              <div className="drawer__items">
                {items.map((item) => (
                  <div className="drawer__item" key={item.key}>
                    <img src={item.product.image} alt="" />
                    <div className="drawer__item-main">
                      <strong>{item.product.name}</strong>
                      <span>
                        {item.label} · RM {item.price}
                      </span>
                      <div className="qty">
                        <button
                          type="button"
                          onClick={() => changeQty(item.key, -1)}
                          aria-label={`Remove one ${item.product.name}, ${item.label}`}
                        >
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => changeQty(item.key, 1)}
                          aria-label={`Add one ${item.product.name}, ${item.label}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <strong className="drawer__item-total">RM {item.price * item.qty}</strong>
                  </div>
                ))}
              </div>

              <div className="drawer__details">
                <h3>Your details</h3>
                <div className="field">
                  <label htmlFor="order-name">Your name *</label>
                  <input
                    id="order-name"
                    value={details.name}
                    onChange={updateDetails('name')}
                    placeholder="Aisyah"
                    autoComplete="name"
                    required
                  />
                </div>
                <p className="field__hint">
                  No number needed — you will send the order from your own WhatsApp.
                </p>

                <h3>Pickup or delivery</h3>
                <div className="fulfilment" role="radiogroup" aria-label="Pickup or delivery">
                  {fulfilmentOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={details.fulfilment === option.value}
                      className={`fulfilment__opt ${details.fulfilment === option.value ? 'is-active' : ''}`}
                      onClick={() => {
                        setDetails((current) => ({ ...current, fulfilment: option.value }))
                        setError('')
                      }}
                    >
                      <strong>{option.label}</strong>
                      <span>{option.hint}</span>
                    </button>
                  ))}
                </div>
                {details.fulfilment === 'delivery' ? (
                  <div className="field">
                    <label htmlFor="order-address">Delivery address *</label>
                    <textarea
                      id="order-address"
                      value={details.address}
                      onChange={updateDetails('address')}
                      placeholder="House / unit, street, area, postcode, city"
                      rows={2}
                      required
                    />
                  </div>
                ) : (
                  <p className="pickup-note">
                    <strong>Collect from</strong>
                    {BRAND.address}
                  </p>
                )}

                <h3>When and remarks</h3>
                <div className="field">
                  <span className="field__legend">Preferred date *</span>
                  <div className="when-days" role="radiogroup" aria-label="Preferred date">
                    {days.map((day) => (
                      <button
                        key={day.value}
                        type="button"
                        role="radio"
                        aria-checked={details.date === day.value}
                        className={`when-day ${details.date === day.value ? 'is-active' : ''}`}
                        disabled={day.disabled}
                        onClick={() => chooseDay(day.value)}
                      >
                        <strong>{day.label}</strong>
                        <span>{day.detail}</span>
                      </button>
                    ))}
                  </div>
                  <span className="field__hint">
                    Studio hours, 10am – 9pm. Today is only shown while a slot is still an hour away.
                  </span>
                </div>
                <div className="field">
                  <label htmlFor="order-time">Preferred time *</label>
                  <select
                    id="order-time"
                    value={details.time}
                    onChange={updateDetails('time')}
                    disabled={!details.date}
                    required
                  >
                    {!details.date && <option value="">Choose a date first</option>}
                    {times.map((time) => (
                      <option key={time.value} value={time.value}>
                        {time.label}
                      </option>
                    ))}
                  </select>
                  {details.date && times.length === 0 && (
                    <span className="field__hint">
                      No slots left on that day — please pick another date.
                    </span>
                  )}
                </div>
                {chosenDay && chosenTime && (
                  <p className="when-summary" aria-live="polite">
                    <span>{details.fulfilment === 'delivery' ? 'Delivery' : 'Pickup'}</span>
                    <strong>
                      {chosenDay.label} · {chosenDay.detail} · {chosenTime.label}
                    </strong>
                  </p>
                )}
                <div className="field">
                  <label htmlFor="order-notes">Remarks</label>
                  <textarea
                    id="order-notes"
                    value={details.notes}
                    onChange={updateDetails('notes')}
                    placeholder="Extra fruit or veg, allergies, glider names, gate code…"
                    rows={1}
                  />
                  <span className="field__hint">Optional — sent with your order on WhatsApp.</span>
                </div>
                {error && <p className="form-error">{error}</p>}
              </div>
            </div>

            <div className="drawer__foot">
              <div className="drawer__total">
                <span>Subtotal</span>
                <strong>RM {total}</strong>
              </div>
              <p>
                No payment is taken here.{' '}
                {details.fulfilment === 'delivery'
                  ? 'The delivery fee is confirmed on WhatsApp.'
                  : 'Pickup is at the Klang studio, by appointment.'}
              </p>
              <button type="button" className="btn btn--amber btn--full" onClick={review}>
                Review order <Arrow />
              </button>
            </div>
          </>
        )}
          </aside>
        </>,
        document.body,
      )}

      <section className="mini-cta">
        <div className="shell mini-cta__inner">
          <div>
            <h2>Need a hand choosing?</h2>
            <p>Tell us their age, weight and what they leave behind. We will keep it simple.</p>
          </div>
          <Link to="/book" className="btn btn--amber">
            Ask the studio <Arrow />
          </Link>
        </div>
      </section>
    </>
  )
}
