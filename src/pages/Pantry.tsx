import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Arrow } from '../components/ui'
import { Reveal } from '../components/Reveal'
import { Sparkles } from '../components/Sparkles'
import { BRAND, products, waLink, type Product, type ProductVariant } from '../data/content'

type Line = { productId: string; variantId: string; qty: number }
type Detailed = { product: Product; variant: ProductVariant; qty: number; key: string }

const STORAGE_KEY = 'mgs-order-v2'
const categories = ['All', 'Main food', 'Meatballs'] as const

function readLines(): Line[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Line[]
    if (!Array.isArray(parsed)) return []
    return parsed.filter((line) => {
      const product = products.find((item) => item.id === line.productId)
      return Boolean(product?.variants.some((variant) => variant.id === line.variantId)) && line.qty > 0
    })
  } catch {
    return []
  }
}

export default function Pantry() {
  const [lines, setLines] = useState<Line[]>(readLines)
  const [picked, setPicked] = useState<Record<string, string>>(() =>
    Object.fromEntries(products.map((product) => [product.id, product.variants[0].id])),
  )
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

  const filtered =
    category === 'All' ? products : products.filter((product) => product.category === category)
  const count = lines.reduce((total, line) => total + line.qty, 0)

  const detailed = useMemo<Detailed[]>(
    () =>
      lines.flatMap((line) => {
        const product = products.find((item) => item.id === line.productId)
        const variant = product?.variants.find((item) => item.id === line.variantId)
        if (!product || !variant) return []
        return [{ product, variant, qty: line.qty, key: `${line.productId}:${line.variantId}` }]
      }),
    [lines],
  )

  const total = detailed.reduce((sum, item) => sum + item.variant.price * item.qty, 0)

  const add = (productId: string, variantId: string) => {
    setLines((current) => {
      const found = current.find((line) => line.productId === productId && line.variantId === variantId)
      if (found) {
        return current.map((line) =>
          line.productId === productId && line.variantId === variantId
            ? { ...line, qty: line.qty + 1 }
            : line,
        )
      }
      return [...current, { productId, variantId, qty: 1 }]
    })
  }

  const changeQty = (productId: string, variantId: string, delta: number) => {
    setLines((current) =>
      current
        .map((line) =>
          line.productId === productId && line.variantId === variantId
            ? { ...line, qty: Math.max(0, line.qty + delta) }
            : line,
        )
        .filter((line) => line.qty > 0),
    )
  }

  const orderMessage = useMemo(() => {
    const items = detailed
      .map(
        (item) =>
          `• ${item.product.name} (${item.variant.label}) × ${item.qty} — RM ${item.variant.price * item.qty}`,
      )
      .join('\n')
    return `Hi MyGliderStories! I would like to order:\n\n${items}\n\nTotal: RM ${total}\n\nName:\nPickup or delivery:\nMeatball flavour (ORI / RED / PURPLE):${note ? `\n${note}` : ''}`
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
            Main food in two series — basic fruit and veg, or with chicken — plus chicken meatballs in three
            flavours. Pick a size, build an order, send it on WhatsApp, pay on pickup.
          </Reveal>
          <Reveal className="page-hero__meta" delay={200}>
            <span>From RM 8</span>
            <span>·</span>
            <span>Made weekly in small batches</span>
            <span>·</span>
            <span>Pickup or delivery</span>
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
            {filtered.map((product, index) => {
              const selected =
                product.variants.find((variant) => variant.id === picked[product.id]) ?? product.variants[0]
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
                    <div className="shop-card__variants" role="group" aria-label={`${product.name} size`}>
                      {product.variants.map((variant) => (
                        <button
                          key={variant.id}
                          type="button"
                          className={`variant ${variant.id === selected.id ? 'is-active' : ''}`}
                          aria-pressed={variant.id === selected.id}
                          onClick={() => setPicked((current) => ({ ...current, [product.id]: variant.id }))}
                        >
                          {variant.label}
                          <span>RM {variant.price}</span>
                        </button>
                      ))}
                    </div>
                    {product.note && <p className="shop-card__note">{product.note}</p>}
                    <div className="shop-card__foot">
                      <strong>RM {selected.price}</strong>
                      <button
                        type="button"
                        className="add-btn"
                        onClick={() => add(product.id, selected.id)}
                      >
                        Add <span aria-hidden="true">+</span>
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
                <div className="drawer__item" key={item.key}>
                  <img src={item.product.image} alt="" />
                  <div className="drawer__item-main">
                    <strong>{item.product.name}</strong>
                    <span>
                      {item.variant.label} · RM {item.variant.price}
                    </span>
                    <div className="qty">
                      <button
                        type="button"
                        onClick={() => changeQty(item.product.id, item.variant.id, -1)}
                        aria-label={`Remove one ${item.product.name}`}
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => changeQty(item.product.id, item.variant.id, 1)}
                        aria-label={`Add one ${item.product.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <strong className="drawer__item-total">RM {item.variant.price * item.qty}</strong>
                </div>
              ))}
            </div>

            <label className="drawer__note">
              <span>Anything we should know?</span>
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Meatball flavour, glider names, pickup day, delivery area…"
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
