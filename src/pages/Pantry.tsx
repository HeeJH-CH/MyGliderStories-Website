import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Arrow } from '../components/ui'
import { Reveal } from '../components/Reveal'
import { Sparkles } from '../components/Sparkles'
import { BRAND, products, waLink } from '../data/content'

type Line = { id: string; qty: number }

const STORAGE_KEY = 'mgs-order-v1'
const categories = ['All', 'Staple', 'Treats'] as const

function readLines(): Line[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Line[]
    if (!Array.isArray(parsed)) return []
    return parsed.filter((line) => products.some((product) => product.id === line.id) && line.qty > 0)
  } catch {
    return []
  }
}

export default function Pantry() {
  const [lines, setLines] = useState<Line[]>(readLines)
  const [category, setCategory] = useState<(typeof categories)[number]>('All')
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('')

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
  }, [lines])

  useEffect(() => {
    document.body.classList.toggle('drawer-open', open)
    return () => document.body.classList.remove('drawer-open')
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const filtered = category === 'All' ? products : products.filter((product) => product.category === category)
  const count = lines.reduce((total, line) => total + line.qty, 0)

  const detailed = useMemo(
    () =>
      lines
        .map((line) => {
          const product = products.find((item) => item.id === line.id)
          return product ? { ...product, qty: line.qty } : null
        })
        .filter((item): item is (typeof products)[number] & { qty: number } => item !== null),
    [lines],
  )

  const total = detailed.reduce((sum, item) => sum + item.price * item.qty, 0)

  const add = (id: string) => {
    setLines((current) => {
      const found = current.find((line) => line.id === id)
      if (found) return current.map((line) => (line.id === id ? { ...line, qty: line.qty + 1 } : line))
      return [...current, { id, qty: 1 }]
    })
  }

  const changeQty = (id: string, delta: number) => {
    setLines((current) =>
      current
        .map((line) => (line.id === id ? { ...line, qty: Math.max(0, line.qty + delta) } : line))
        .filter((line) => line.qty > 0),
    )
  }

  const orderMessage = useMemo(() => {
    const items = detailed.map((item) => `• ${item.name} × ${item.qty} — RM ${item.price * item.qty}`).join('\n')
    return `Hi MyGliderStories! I would like to order:\n\n${items}\n\nTotal: RM ${total}\n\nName:\nPickup or delivery:\nAnything else:${note ? `\n${note}` : ''}`
  }, [detailed, total, note])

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
            Two things, made properly: frozen main food in nutrient cubes, and chicken meatballs boiled in
            plain water. Build an order here, send it on WhatsApp, pay on pickup.
          </Reveal>
          <Reveal className="page-hero__meta" delay={200}>
            <span>Restocked weekly</span>
            <span>·</span>
            <span>Pickup at the studio</span>
            <span>·</span>
            <span>Delivery on request</span>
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
            <button type="button" className="order-pill" onClick={() => setOpen(true)}>
              Your order
              <span>{count}</span>
              {count > 0 && <strong>RM {total}</strong>}
            </button>
          </div>

          <div className="shop-grid">
            {filtered.map((product, index) => (
              <Reveal key={product.id} delay={(index % 3) * 70} className="shop-card">
                <div className="shop-card__media">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {product.badge && <span className="badge">{product.badge}</span>}
                  <span className="shop-card__cat">{product.category}</span>
                </div>
                <div className="shop-card__body">
                  <div className="shop-card__title">
                    <h3>{product.name}</h3>
                    <span>{product.size}</span>
                  </div>
                  <p>{product.blurb}</p>
                  <div className="shop-card__foot">
                    <strong>RM {product.price}</strong>
                    <button type="button" className="add-btn" onClick={() => add(product.id)}>
                      Add <span aria-hidden="true">+</span>
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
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
              <h3>Not sure what they need?</h3>
              <p>
                Send a photo of your current food and we will suggest a simple switch — no hard sell.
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

      <div className={`drawer-backdrop ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden={!open} />
      <aside className={`drawer ${open ? 'is-open' : ''}`} aria-label="Your order" aria-hidden={!open}>
        <div className="drawer__head">
          <div>
            <span className="eyebrow__dot" />
            <h2>Your order</h2>
          </div>
          <button type="button" className="drawer__close" onClick={() => setOpen(false)} aria-label="Close order">
            <span />
            <span />
          </button>
        </div>

        {detailed.length === 0 ? (
          <div className="drawer__empty">
            <p>Nothing here yet.</p>
            <span>Add a tub or a pack and we will build the message for you.</span>
            <button type="button" className="text-link" onClick={() => setOpen(false)}>
              Back to the pantry <Arrow />
            </button>
          </div>
        ) : (
          <>
            <div className="drawer__items">
              {detailed.map((item) => (
                <div className="drawer__item" key={item.id}>
                  <img src={item.image} alt="" />
                  <div className="drawer__item-main">
                    <strong>{item.name}</strong>
                    <span>
                      RM {item.price} · {item.size}
                    </span>
                    <div className="qty">
                      <button type="button" onClick={() => changeQty(item.id, -1)} aria-label={`Remove one ${item.name}`}>
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => changeQty(item.id, 1)} aria-label={`Add one ${item.name}`}>
                        +
                      </button>
                    </div>
                  </div>
                  <strong className="drawer__item-total">RM {item.price * item.qty}</strong>
                </div>
              ))}
            </div>

            <label className="drawer__note">
              <span>Anything we should know?</span>
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Glider names, pickup day, delivery area…"
                rows={3}
              />
            </label>

            <div className="drawer__foot">
              <div className="drawer__total">
                <span>Total</span>
                <strong>RM {total}</strong>
              </div>
              <p>
                No payment is taken here. Send your order on WhatsApp and we will confirm stock, pickup or
                delivery.
              </p>
              <a
                className="btn btn--amber btn--full"
                href={waLink(orderMessage)}
                target="_blank"
                rel="noreferrer"
              >
                Send order on WhatsApp <Arrow />
              </a>
              <a className="drawer__call" href={`tel:+${BRAND.whatsapp}`}>
                Or call {BRAND.whatsappDisplay}
              </a>
            </div>
          </>
        )}
      </aside>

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
