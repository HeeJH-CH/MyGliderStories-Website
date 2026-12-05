import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { Arrow } from '../components/ui'
import { Reveal } from '../components/Reveal'
import { Sparkles } from '../components/Sparkles'
import {
  BRAND,
  productImage,
  productImageRule,
  products,
  waLink,
  type ProductImageRule,
} from '../data/content'
import { asset } from '../lib/asset'
import { tx, useLang } from '../lib/i18n'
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
  type OrderProblem,
} from '../lib/order'

type Category = 'all' | 'main' | 'meatballs'

type Step = 'cart' | 'review' | 'sent'

export default function Pantry() {
  const { t, say, lang } = useLang()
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
  const [category, setCategory] = useState<Category>('all')
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<Step>('cart')
  const [details, setDetails] = useState<OrderDetails>(emptyDetails)
  const [message, setMessage] = useState('')
  const [error, setError] = useState<OrderProblem>('')
  const [copied, setCopied] = useState(false)
  const [added, setAdded] = useState('')

  const drawerRef = useRef<HTMLElement>(null)

  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: t.pantry.catAll },
    { id: 'main', label: t.pantry.catMain },
    { id: 'meatballs', label: t.pantry.catMeatballs },
  ]

  const items = useMemo(() => detailLines(lines, lang), [lines, lang])
  const count = cartCount(lines)
  const total = cartTotal(items)
  const days = useMemo(
    () =>
      orderDayOptions(10, lang).map((day) => ({
        ...day,
        disabled: orderTimeOptions(day.value, lang).length === 0,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [open, lang],
  )
  const times = useMemo(
    () => orderTimeOptions(details.date, lang),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [details.date, open, lang],
  )
  const chosenDay = days.find((day) => day.value === details.date)
  const chosenTime = times.find((time) => time.value === details.time)
  const filtered =
    category === 'all' ? products : products.filter((product) => product.category === category)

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
      const options = orderTimeOptions(date, lang)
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
            {t.pantry.eyebrow}
          </Reveal>
          <Reveal delay={60}>
            <h1>
              {t.pantry.line1}
              <br />
              {t.pantry.line2} <em>{t.pantry.line3}</em>
            </h1>
          </Reveal>
          <Reveal as="p" className="page-hero__lede" delay={140}>
            {t.pantry.lede}
          </Reveal>
          <Reveal className="page-hero__meta" delay={200}>
            <span>{t.pantry.meta1}</span>
            <span>·</span>
            <span>{t.pantry.meta2}</span>
            <span>·</span>
            <span>{t.pantry.meta3}</span>
          </Reveal>
        </div>
        <div className="page-hero__orb page-hero__orb--3" aria-hidden="true" />
        <Sparkles count={6} />
      </section>

      <section className="section pantry-shop">
        <div className="shell">
          <div className="shop-bar">
            <div className="shop-filters" role="tablist" aria-label={t.pantry.yourOrder}>
              {categories.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={category === item.id}
                  className={`chip ${category === item.id ? 'is-active' : ''}`}
                  onClick={() => setCategory(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`order-pill ${count > 0 ? 'has-items' : ''}`}
              onClick={openDrawer}
            >
              {t.pantry.yourOrder}
              <span key={count}>{count}</span>
              {count > 0 && <strong>RM {total}</strong>}
            </button>
            <p className="sr-only" aria-live="polite">
              {count === 0 ? t.pantry.emptyAria : `${count} ${t.pantry.itemsInOrder}, RM ${total}.`}
            </p>
          </div>

          <p className="shop-intro">
            {say(
              tx(
                'Two things, made weekly in small batches: the cubes they eat every night, and the meatballs they wait by the door for.',
                'Dua perkara, dibuat setiap minggu dalam batch kecil: kiub yang mereka makan setiap malam, dan bebola yang mereka tunggu di pintu.',
                '每周小批量做两样东西：它们每晚吃的方块，和它们守在门口等的鸡肉丸。',
              ),
            )}
          </p>

          <div className="shop-grid">
            {filtered.map((product, index) => {
              const chosen = picked[product.id] ?? {}
              const selected =
                product.variants.find((variant) =>
                  Object.entries(variant.options).every(([key, value]) => chosen[key] === value),
                ) ?? product.variants[0]
              const chosenExtras = extras[product.id] ?? []
              const selectedAddons =
                product.addons?.choices.filter((choice) => chosenExtras.includes(choice.id)) ?? []
              const price = (product.addons?.price ?? 0) * selectedAddons.length + selected.price
              const currentKey = lineKey(product.id, selected.id, chosenExtras)
              const productName = say(product.name)
              const shot = productImage(product, chosen, chosenExtras)
              const activeRule = productImageRule(product, chosen, chosenExtras)
              const shotThumbs = [
                {
                  key: 'plain',
                  src: product.image,
                  rule: undefined as ProductImageRule | undefined,
                },
                ...(product.images ?? []).map((rule) => ({
                  key: `${rule.src}${rule.addon ?? ''}`,
                  src: rule.src,
                  rule: rule as ProductImageRule | undefined,
                })),
              ]
              const shotLabel = (rule?: ProductImageRule) => {
                if (!rule) return say(tx('Plain recipe', 'Resipi biasa', '原味配方'))
                const parts: string[] = []
                Object.entries(rule.options ?? {}).forEach(([key, value]) => {
                  const choice = product.groups
                    .find((group) => group.key === key)
                    ?.choices.find((item) => item.id === value)
                  if (choice) parts.push(say(choice.label))
                })
                const addon = product.addons?.choices.find((choice) => choice.id === rule.addon)
                if (addon) parts.push(say(addon.label))
                return parts.join(' · ')
              }
              const pickShot = (rule?: ProductImageRule) => {
                Object.entries(rule?.options ?? {}).forEach(([key, value]) =>
                  choose(product.id, key, value),
                )
                if (product.addons) {
                  setExtras((current) => ({
                    ...current,
                    [product.id]: rule?.addon ? [rule.addon] : [],
                  }))
                }
              }
              return (
                <Reveal key={product.id} delay={(index % 3) * 70} className="shop-card">
                  <div className="shop-card__media">
                    <img key={shot.src} src={shot.src} alt={say(shot.alt)} loading="lazy" />
                    {product.badge && <span className="badge">{say(product.badge)}</span>}
                    <span className="shop-card__cat">
                      {product.category === 'main' ? t.pantry.catMain : t.pantry.catMeatballs}
                    </span>
                  </div>
                  <div className="shop-card__body">
                    {product.images && product.images.length > 0 && (
                      <div className="shop-card__thumbs" role="group" aria-label={productName}>
                        {shotThumbs.map((thumb) => {
                          const isActive = thumb.rule ? thumb.rule === activeRule : !activeRule
                          const label = shotLabel(thumb.rule)
                          return (
                            <button
                              key={thumb.key}
                              type="button"
                              className={isActive ? 'is-active' : ''}
                              aria-pressed={isActive}
                              title={label}
                              aria-label={`${productName} — ${label}`}
                              onClick={() => pickShot(thumb.rule)}
                            >
                              <img src={thumb.src} alt="" loading="lazy" />
                            </button>
                          )
                        })}
                      </div>
                    )}
                    <div className="shop-card__title">
                      <h3>{productName}</h3>
                      <span>{say(selected.detail)}</span>
                    </div>
                    <p>{say(product.blurb)}</p>
                    {product.groups.map((group) => (
                      <div className="shop-card__option" key={group.key}>
                        <span className="shop-card__option-label">{say(group.label)}</span>
                        <div
                          className="shop-card__variants"
                          role="group"
                          aria-label={`${productName} ${say(group.label)}`}
                        >
                          {group.choices.map((choice) => (
                            <button
                              key={choice.id}
                              type="button"
                              className={`variant ${chosen[group.key] === choice.id ? 'is-active' : ''}`}
                              aria-pressed={chosen[group.key] === choice.id}
                              title={say(choice.note)}
                              onClick={() => choose(product.id, group.key, choice.id)}
                            >
                              {say(choice.label)}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                    {product.addons && (
                      <div className="shop-card__option">
                        <span className="shop-card__option-label">
                          {say(product.addons.label)} · RM {product.addons.price} {t.pantry.each}
                        </span>
                        <div
                          className="shop-card__variants"
                          role="group"
                          aria-label={`${productName} ${say(product.addons.label)}`}
                        >
                          {product.addons.choices.map((choice) => (
                            <button
                              key={choice.id}
                              type="button"
                              className={`variant ${chosenExtras.includes(choice.id) ? 'is-active' : ''}`}
                              aria-pressed={chosenExtras.includes(choice.id)}
                              title={say(choice.note)}
                              onClick={() => toggleExtra(product.id, choice.id)}
                            >
                              + {say(choice.label)}
                            </button>
                          ))}
                        </div>
                        <span className="shop-card__option-hint">
                          {selectedAddons.length > 0
                            ? `${t.pantry.mixedIn}: ${selectedAddons.map((addon) => say(addon.label)).join(', ')}`
                            : t.pantry.nothingSelected}
                        </span>
                      </div>
                    )}
                    {product.note && <p className="shop-card__note">{say(product.note)}</p>}
                    <div className="shop-card__foot">
                      <strong>RM {price}</strong>
                      <button
                        type="button"
                        className={`add-btn ${added === currentKey ? 'is-added' : ''}`}
                        onClick={() => add(product.id, selected.id, chosenExtras)}
                      >
                        {added === currentKey ? (
                          <>
                            {t.pantry.added} <span aria-hidden="true">✓</span>
                          </>
                        ) : (
                          <>
                            {t.pantry.add} <span aria-hidden="true">+</span>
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
              <h3>{t.pantry.guideTitle}</h3>
              <p>{t.pantry.guideBody}</p>
            </div>
            <div>
              <span className="pantry-notes__icon" aria-hidden="true">✦</span>
              <h3>{t.pantry.freshTitle}</h3>
              <p>{t.pantry.freshBody}</p>
            </div>
            <div>
              <span className="pantry-notes__icon" aria-hidden="true">✦</span>
              <h3>{t.pantry.tasteTitle}</h3>
              <p>{t.pantry.tasteBody}</p>
            </div>
          </div>

          <div className="shop-trade">
            <div>
              <h3>{t.pantry.tradeTitle}</h3>
              <p>{t.pantry.tradeBody}</p>
            </div>
            <a
              className="btn btn--outline-dark"
              href={waLink('Hi MyGliderStories! I would like pantry trade rates. My shop:')}
              target="_blank"
              rel="noreferrer"
            >
              {t.pantry.tradeCta} <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="section feeding-guide">
        <div className="shell feeding-guide__grid">
          <Reveal className="feeding-guide__media" variant="left">
            <img
              src={asset('/images/feeding-guide.jpg')}
              alt={say(
                tx(
                  'Three-step feeding guide: take two to three cubes per glider, serve directly, then clear the bowl in the morning',
                  'Panduan memberi makan tiga langkah: ambil dua hingga tiga kiub seekor, hidang terus, kemudian kosongkan mangkuk pada pagi',
                  '三步喂食指南：每只取两到三块、直接上桌、早上清空碗',
                ),
              )}
              loading="lazy"
            />
          </Reveal>
          <div className="feeding-guide__copy">
            <p className="eyebrow">
              <span className="eyebrow__dot" />
              {say(tx('How to feed', 'Cara memberi makan', '怎么喂'))}
            </p>
            <h2>{say(tx('Three cubes. No cooking.', 'Tiga kiub. Tanpa memasak.', '三块，免煮。'))}</h2>
            <p className="feeding-guide__lede">
              {say(
                tx(
                  'The cubes are already balanced and frozen — feeding is the easy part.',
                  'Kiub sudah seimbang dan dibekukan — memberi makan ialah bahagian yang mudah.',
                  '方块已经调配好并冷冻——喂食才是最轻松的部分。',
                ),
              )}
            </p>
            <ol className="feeding-steps">
              <li>
                <span>01</span>
                <div>
                  <h3>{say(tx('Take 2–3 cubes per glider', 'Ambil 2–3 kiub seekor', '每只取 2–3 块'))}</h3>
                  <p>
                    {say(
                      tx(
                        'Straight from the freezer — adjust a little for appetite, age and how active they are at night.',
                        'Terus dari peti sejuk — laraskan sedikit mengikut selera, umur dan keaktifan malam mereka.',
                        '直接从冷冻库拿出——按食欲、年纪和夜间活动量稍微调整。',
                      ),
                    )}
                  </p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>{say(tx('Serve as it is', 'Hidang terus', '直接上桌'))}</h3>
                  <p>
                    {say(
                      tx(
                        'No cooking, no soaking overnight. Add a meatball or extra fruit if they are extra hungry.',
                        'Tiada memasak, tiada rendaman semalaman. Tambah bebola atau buah jika mereka lebih lapar.',
                        '不用煮、不用提前泡。特别饿的话加一颗鸡肉丸或一点水果。',
                      ),
                    )}
                  </p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>{say(tx('Clear the bowl in the morning', 'Kosongkan mangkuk pada pagi', '早上清空碗'))}</h3>
                  <p>
                    {say(
                      tx(
                        'Take out whatever is left after breakfast, so the next night starts fresh.',
                        'Buang sisa selepas sarapan, supaya malam seterusnya bermula segar.',
                        '早餐后把剩下的拿走，让下一晚从新鲜的开始。',
                      ),
                    )}
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {createPortal(
        <>
          <div
            className={`drawer-backdrop ${open ? 'is-open' : ''}`}
            onClick={() => setOpen(false)}
            aria-hidden={!open}
          />
          <aside
            className={`drawer ${open ? 'is-open' : ''}`}
            aria-label={t.pantry.yourOrder}
            aria-hidden={!open}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            ref={drawerRef}
          >
            <div className="drawer__head">
              <div>
                <span className="eyebrow__dot" />
                <h2>
                  {step === 'review'
                    ? t.pantry.drawerReview
                    : step === 'sent'
                      ? t.pantry.drawerSent
                      : t.pantry.drawerOrder}
                </h2>
              </div>
              <button
                type="button"
                className="drawer__close"
                onClick={() => setOpen(false)}
                aria-label={t.pantry.closeOrder}
              >
                <span />
                <span />
              </button>
            </div>

            {step === 'sent' ? (
              <div className="drawer__sent">
                <span className="sent__mark" aria-hidden="true">✓</span>
                <h3>{t.pantry.sentTitle}</h3>
                <p>
                  {details.fulfilment === 'delivery'
                    ? t.pantry.sentBodyDelivery
                    : t.pantry.sentBodyPickup}
                </p>
                <div className="sent__preview">{message}</div>
                <div className="drawer__sent-actions">
                  <a
                    className="btn btn--amber btn--full"
                    href={waLink(message)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.common.openWhatsApp} <Arrow />
                  </a>
                  <button type="button" className="btn btn--outline-dark btn--full" onClick={copy}>
                    {copied ? t.common.copied : t.pantry.copyOrder}
                  </button>
                  <button type="button" className="text-link" onClick={() => setOpen(false)}>
                    {t.common.backToPantry} <Arrow />
                  </button>
                </div>
                <a className="drawer__call" href={`tel:+${BRAND.whatsapp}`}>
                  {t.pantry.orCall} {BRAND.whatsappDisplay}
                </a>
              </div>
            ) : items.length === 0 ? (
              <div className="drawer__empty">
                <p>{t.pantry.emptyTitle}</p>
                <span>{t.pantry.emptyBody}</span>
                <button type="button" className="text-link" onClick={() => setOpen(false)}>
                  {t.common.backToPantry} <Arrow />
                </button>
              </div>
            ) : step === 'review' ? (
              <>
                <div className="drawer__body">
                  <ul className="review-list">
                    {items.map((item) => (
                      <li key={item.key}>
                        <span>
                          {say(item.product.name)} · {item.label} × {item.qty}
                        </span>
                        <strong>RM {item.price * item.qty}</strong>
                      </li>
                    ))}
                  </ul>
                  <div className="review-block">
                    <span>{t.pantry.collectOrDeliver}</span>
                    <strong>
                      {details.fulfilment === 'delivery' ? t.pantry.delivery : t.pantry.pickup}
                    </strong>
                    {details.fulfilment === 'delivery' && <p>{details.address}</p>}
                    {details.date && details.time && (
                      <p>
                        {t.pantry.preferred}: {formatOrderWhen(details.date, details.time, lang)}
                      </p>
                    )}
                  </div>
                  <div className="review-block">
                    <span>{t.pantry.contact}</span>
                    <strong>{details.name}</strong>
                    <p>
                      {t.pantry.remarksLine}: {details.notes.trim() || '—'}
                    </p>
                  </div>
                  {error && <p className="form-error">{t.errors[error]}</p>}
                </div>
                <div className="drawer__foot">
                  <div className="drawer__total">
                    <span>{t.pantry.subtotal}</span>
                    <strong>RM {total}</strong>
                  </div>
                  <p>
                    {details.fulfilment === 'delivery'
                      ? t.pantry.reviewNoteDelivery
                      : t.pantry.reviewNotePickup}
                  </p>
                  <button type="button" className="btn btn--amber btn--full" onClick={confirm}>
                    {t.pantry.confirmSend} <Arrow />
                  </button>
                  <button type="button" className="drawer__back" onClick={() => setStep('cart')}>
                    {t.pantry.editOrder}
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="drawer__body">
                  <div className="drawer__items">
                    {items.map((item) => (
                      <div className="drawer__item" key={item.key}>
                        <img src={item.image} alt="" />
                        <div className="drawer__item-main">
                          <strong>{say(item.product.name)}</strong>
                          <span>
                            {item.label} · RM {item.price}
                          </span>
                          <div className="qty">
                            <button
                              type="button"
                              onClick={() => changeQty(item.key, -1)}
                              aria-label={`− ${say(item.product.name)}, ${item.label}`}
                            >
                              −
                            </button>
                            <span>{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => changeQty(item.key, 1)}
                              aria-label={`+ ${say(item.product.name)}, ${item.label}`}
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
                    <h3>{t.pantry.yourDetails}</h3>
                    <div className="field">
                      <label htmlFor="order-name">{t.pantry.nameLabel} *</label>
                      <input
                        id="order-name"
                        value={details.name}
                        onChange={updateDetails('name')}
                        placeholder={t.pantry.namePlaceholder}
                        autoComplete="name"
                        required
                      />
                    </div>
                    <p className="field__hint">{t.pantry.noNumberHint}</p>

                    <h3>{t.pantry.fulfilmentTitle}</h3>
                    <div className="fulfilment" role="radiogroup" aria-label={t.pantry.fulfilmentTitle}>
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
                          <strong>{say(option.label)}</strong>
                          <span>{say(option.hint)}</span>
                        </button>
                      ))}
                    </div>
                    {details.fulfilment === 'delivery' ? (
                      <div className="field">
                        <label htmlFor="order-address">{t.pantry.deliveryAddress} *</label>
                        <textarea
                          id="order-address"
                          value={details.address}
                          onChange={updateDetails('address')}
                          placeholder={t.pantry.addressPlaceholder}
                          rows={2}
                          required
                        />
                      </div>
                    ) : (
                      <p className="pickup-note">
                        <strong>{t.pantry.collectFrom}</strong>
                        {BRAND.address}
                      </p>
                    )}

                    <h3>{t.pantry.whenTitle}</h3>
                    <div className="field">
                      <span className="field__legend">{t.pantry.preferredDate} *</span>
                      <div className="when-days" role="radiogroup" aria-label={t.pantry.preferredDate}>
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
                      <span className="field__hint">{t.pantry.hoursHint}</span>
                    </div>
                    <div className="field">
                      <label htmlFor="order-time">{t.pantry.preferredTime} *</label>
                      <select
                        id="order-time"
                        value={details.time}
                        onChange={updateDetails('time')}
                        disabled={!details.date}
                        required
                      >
                        {!details.date && <option value="">{t.pantry.chooseDateFirst}</option>}
                        {times.map((time) => (
                          <option key={time.value} value={time.value}>
                            {time.label}
                          </option>
                        ))}
                      </select>
                      {details.date && times.length === 0 && (
                        <span className="field__hint">{t.pantry.noSlots}</span>
                      )}
                    </div>
                    {chosenDay && chosenTime && (
                      <p className="when-summary" aria-live="polite">
                        <span>
                          {details.fulfilment === 'delivery' ? t.pantry.delivery : t.pantry.pickup}
                        </span>
                        <strong>
                          {chosenDay.label} · {chosenDay.detail} · {chosenTime.label}
                        </strong>
                      </p>
                    )}
                    <div className="field">
                      <label htmlFor="order-notes">{t.pantry.notesLabel}</label>
                      <textarea
                        id="order-notes"
                        value={details.notes}
                        onChange={updateDetails('notes')}
                        placeholder={t.pantry.notesPlaceholder}
                        rows={1}
                      />
                      <span className="field__hint">{t.pantry.notesHint}</span>
                    </div>
                    {error && <p className="form-error">{t.errors[error]}</p>}
                  </div>
                </div>

                <div className="drawer__foot">
                  <div className="drawer__total">
                    <span>{t.pantry.subtotal}</span>
                    <strong>RM {total}</strong>
                  </div>
                  <p>
                    {details.fulfilment === 'delivery'
                      ? t.pantry.deliveryNote
                      : t.pantry.pickupNote}
                  </p>
                  <button type="button" className="btn btn--amber btn--full" onClick={review}>
                    {t.pantry.reviewOrder} <Arrow />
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
            <h2>{t.pantry.ctaTitle}</h2>
            <p>{t.pantry.ctaBody}</p>
          </div>
          <Link to="/book" className="btn btn--amber">
            {t.pantry.ctaButton} <Arrow />
          </Link>
        </div>
      </section>
    </>
  )
}
