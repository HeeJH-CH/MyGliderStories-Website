import { Link } from 'react-router-dom'
import { ChapterRail, type Chapter } from '../components/ChapterRail'
import { openQuickBook } from '../components/QuickBook'
import { Reveal } from '../components/Reveal'
import { Counter } from '../components/Counter'
import { Magnetic } from '../components/Magnetic'
import { Marquee } from '../components/Marquee'
import { Sparkles } from '../components/Sparkles'
import { TiltCard } from '../components/TiltCard'
import { Arrow, FaqList, SectionHead } from '../components/ui'
import { BRAND, boardingPerks, careSteps, faqs, services, testimonials, waLink } from '../data/content'
import { scrollToId } from '../lib/hooks'
import { asset } from '../lib/asset'
import { tx, useLang } from '../lib/i18n'

export default function Home() {
  const { t, say } = useLang()

  const chapters: Chapter[] = [
    { id: 'top', label: say(tx('Studio', 'Studio', '工作室')) },
    { id: 'intro', label: say(tx('Why us', 'Mengapa kami', '为什么选我们')) },
    { id: 'care', label: t.nav.care },
    { id: 'visit', label: say(tx('A visit', 'Lawatan', '一次到访')) },
    { id: 'hotel', label: t.nav.hotel },
    { id: 'notes', label: say(tx('Kind words', 'Kata baik', '好评')) },
    { id: 'faq', label: 'FAQ' },
    { id: 'book', label: t.nav.book },
  ]

  const marqueeItems = [
    t.home.m1,
    t.home.m2,
    t.home.m3,
    t.home.m4,
    t.home.m5,
    t.home.m6,
    t.home.m7,
    t.home.m8,
  ]

  const stats = [
    { value: BRAND.followers, label: t.home.stat1 },
    { value: '14+', label: t.home.stat2 },
    { value: 'RM 12', label: t.home.stat3 },
    { value: '1', label: t.home.stat4 },
  ]

  return (
    <div className="home-snap">
      <ChapterRail chapters={chapters} />

      <section id="top" className="hero">
        <div className="hero__aura" aria-hidden="true" />
        <Sparkles className="hero__sparkles" />

        <div className="shell hero__frame">
          <Reveal as="div" className="hero__top" variant="blur">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" />
              {t.home.eyebrow}
            </p>
            <span className="hero__est">{t.home.est.replace('{n}', BRAND.followers)}</span>
          </Reveal>

          <div className="hero__title-block">
            <h1 className="hero__title">
              <span className="hero__line">
                <span>{t.home.heroLine1}</span>
              </span>
              <span className="hero__line">
                <span>
                  {t.home.heroLine2} <em>{t.home.heroEm}</em>
                </span>
              </span>
            </h1>
            <Reveal className="hero__copy" delay={180}>
              <p className="hero__lede">{t.home.heroLede}</p>
              <div className="hero__actions">
                <Magnetic>
                  <button type="button" className="btn btn--amber" onClick={openQuickBook}>
                    {t.common.bookAppointment} <Arrow />
                  </button>
                </Magnetic>
                <Magnetic strength={7}>
                  <a
                    className="btn btn--ghost"
                    href={waLink('Hi MyGliderStories! I would like to order from the pantry.')}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.home.heroOrder}
                  </a>
                </Magnetic>
              </div>
              <ul className="hero__facts">
                <li>
                  <strong>14+</strong>
                  {t.home.factYears}
                </li>
                <li>
                  <strong>7</strong>
                  {t.home.factSeven}
                </li>
                <li>
                  <strong>1</strong>
                  {t.home.factOne}
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal as="div" className="hero__visual" variant="scale" delay={120}>
            <figure className="hero__photo">
              <img
                src={asset('/images/glider-hand.jpg')}
                alt={say(
                  tx(
                    'One of our sugar gliders sitting on an open hand, tail curled around the palm',
                    'Seekor sugar glider kami duduk di atas tapak tangan terbuka, ekor bergulung di telapak',
                    '我们的一只蜜袋鼯坐在张开的手上，尾巴卷着手心',
                  ),
                )}
              />
              <figcaption>
                <span>{t.home.photoCaption}</span>
                {t.home.photoCaptionSub}
              </figcaption>
            </figure>
            <figure className="hero__inset">
              <img
                src={asset('/images/glider-portrait.jpg')}
                alt={say(
                  tx(
                    "Close-up of a sugar glider's face, dark eye mask and pink nose",
                    'Gambar dekat muka sugar glider, topeng mata gelap dan hidung merah jambu',
                    '蜜袋鼯脸部特写，深色眼罩与粉色鼻子',
                  ),
                )}
              />
            </figure>
          </Reveal>
        </div>

        <div className="hero__bar">
          <div className="shell hero__bar-inner">
            <span>{t.home.barNails}</span>
            <span>{t.home.barFood}</span>
            <span>{t.home.barHotel}</span>
            <span>{t.home.barBirds}</span>
            <button type="button" className="hero__scroll" onClick={() => scrollToId('care')}>
              {t.home.explore} <Arrow />
            </button>
          </div>
        </div>
      </section>

      <Marquee items={marqueeItems} />

      <section className="stats-band" aria-label={t.home.statsLabel}>
        <div className="shell stats-band__grid">
          {stats.map((stat) => (
            <Reveal className="stat" key={stat.label}>
              <p className="stat__value">
                <Counter value={stat.value} />
              </p>
              <p className="stat__label">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="intro" className="section intro">
        <div className="shell intro__grid">
          <Reveal className="intro__media" variant="scale">
            <div className="intro__panel">
              <img className="intro__panel-mark" src={asset('/logo-glider.png')} alt="" loading="lazy" />
              <blockquote>
                {t.home.quote1}
                <br />
                {t.home.quote2}
                <br />
                {t.home.quote3}
              </blockquote>
              <span className="intro__panel-note">{t.home.quoteNote}</span>
            </div>
          </Reveal>

          <div className="intro__copy">
            <SectionHead
              eyebrow={t.home.introEyebrow}
              title={
                <>
                  {t.home.introLine1} <em>{t.home.introEm}</em>
                </>
              }
              lede={t.home.introLede}
            />
            <Reveal className="intro__list" delay={120}>
              <div className="mini-row">
                <span className="mini-row__num">01</span>
                <div>
                  <h3>{t.home.mini1}</h3>
                  <p>{t.home.mini1Body}</p>
                </div>
              </div>
              <div className="mini-row">
                <span className="mini-row__num">02</span>
                <div>
                  <h3>{t.home.mini2}</h3>
                  <p>{t.home.mini2Body}</p>
                </div>
              </div>
              <div className="mini-row">
                <span className="mini-row__num">03</span>
                <div>
                  <h3>{t.home.mini3}</h3>
                  <p>{t.home.mini3Body}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <Link to="/story" className="text-link">
                {t.common.readStory} <Arrow />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="care" className="section services">
        <div className="shell">
          <SectionHead
            eyebrow={t.home.careEyebrow}
            title={
              <>
                {t.home.careLine1}
                <br />
                {t.home.careLine2} <em>{t.home.careEm}</em>
              </>
            }
            action={
              <Link to="/services" className="btn btn--outline-dark">
                {t.home.careAction} <Arrow />
              </Link>
            }
          />

          <div className="service-grid">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 90} variant="up">
                <TiltCard className="service-card-wrap">
                  <article className={`service-card service-card--${service.tone}`}>
                    <div className="service-card__media">
                      <img src={service.image} alt={say(service.imageAlt)} loading="lazy" />
                      <span className="service-card__index">0{index + 1}</span>
                    </div>
                    <div className="service-card__body">
                      <p className="service-card__tag">{say(service.tagline)}</p>
                      <h3>{say(service.name)}</h3>
                      <p className="service-card__desc">{say(service.description)}</p>
                      <ul className="service-card__list">
                        {service.includes.slice(0, 3).map((item) => (
                          <li key={say(item)}>{say(item)}</li>
                        ))}
                      </ul>
                      <div className="service-card__foot">
                        <div>
                          <strong>{service.price}</strong>
                          <span>{say(service.unit)}</span>
                        </div>
                        <Link
                          to="/book"
                          className="round-link"
                          aria-label={`${t.common.bookSlot}: ${say(service.name)}`}
                        >
                          <Arrow />
                        </Link>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="section care-story">
        <div className="shell care-story__grid">
          <div className="care-story__sticky">
            <div className="care-story__orb" aria-hidden="true" />
            <p className="eyebrow">
              <span className="eyebrow__dot" />
              {t.home.visitEyebrow}
            </p>
            <h2>
              {t.home.visitLine1} <em>{t.home.visitEm}</em>
              {t.home.visitLine2}
            </h2>
            <p className="care-story__lede">{t.home.visitLede}</p>
            <div className="care-story__photo">
              <img
                src={asset('/images/hero-glider-wide.jpg')}
                alt={say(
                  tx(
                    'A sugar glider lying along a branch, its dark dorsal stripe and eye mask clear in the low light',
                    'Sugar glider berbaring di atas dahan, jalur belakang gelap dan topeng mata jelas dalam cahaya malap',
                    '蜜袋鼯趴在树枝上，昏暗光线里可见深色背纹与眼罩',
                  ),
                )}
                loading="lazy"
              />
            </div>
            <span className="care-story__caption">{t.home.visitCaption}</span>
          </div>

          <div className="care-story__steps">
            {careSteps.map((step) => (
              <Reveal key={step.numeral} as="article" className="care-step" variant="up">
                <span className="care-step__numeral">{step.numeral}</span>
                <h3>{say(step.title)}</h3>
                <p>{say(step.body)}</p>
                <span className="care-step__line" aria-hidden="true" />
              </Reveal>
            ))}
            <Reveal className="care-story__cta" delay={80}>
              <p>{t.home.visitCta}</p>
              <Link to="/book" className="btn btn--amber">
                {t.home.visitButton} <Arrow />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="hotel" className="section hotel-teaser">
        <div className="shell">
          <div className="hotel-teaser__panel">
            <div className="hotel-teaser__copy">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__dot" />
                {t.home.hotelEyebrow}
              </p>
              <h2>
                {t.home.hotelLine1}
                <br />
                {t.home.hotelLine2} <em>{t.home.hotelEm}</em>
              </h2>
              <p>{t.home.hotelLede}</p>
              <div className="hotel-teaser__perks">
                {boardingPerks.map((perk) => (
                  <div key={say(perk.title)}>
                    <h3>{say(perk.title)}</h3>
                    <p>{say(perk.body)}</p>
                  </div>
                ))}
              </div>
              <div className="hotel-teaser__actions">
                <Link to="/boarding" className="btn btn--cream">
                  {t.home.hotelCta} <Arrow />
                </Link>
                <a
                  className="hotel-teaser__rate"
                  href={waLink('Hi MyGliderStories! I would like a boarding quote. My travel dates are:')}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.common.from} <strong>RM 18</strong> {t.home.hotelRate}
                </a>
              </div>
            </div>
            <div className="hotel-teaser__media">
              <img
                src={asset('/images/bonding-pouch.jpg')}
                alt={say(
                  tx(
                    'A sugar glider curled inside a red mesh travel pouch',
                    'Sugar glider bergulung dalam pouch perjalanan mesh merah',
                    '蜜袋鼯蜷在红色网布外出袋里',
                  ),
                )}
                loading="lazy"
              />
              <div className="hotel-teaser__note">
                <span className="hotel-teaser__note-dot" />
                <div>
                  <strong>{t.home.noteTitle}</strong>
                  <p>{t.home.noteBody}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="notes" className="section testimonials">
        <div className="shell">
          <SectionHead
            eyebrow={t.home.notesEyebrow}
            title={
              <>
                {t.home.notesLine1}
                <br />
                {t.home.notesLine2} <em>{t.home.notesEm}</em>
              </>
            }
            align="center"
          />
          <div className="quote-grid">
            {testimonials.map((testimonial, index) => (
              <Reveal
                as="figure"
                className={`quote quote--${index + 1}`}
                key={testimonial.name}
                delay={index * 90}
              >
                <span className="quote__mark" aria-hidden="true">
                  “
                </span>
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>
                  <strong>{testimonial.name}</strong>
                  <span>{say(testimonial.detail)}</span>
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="trade" className="trade">
        <div className="shell trade__inner">
          <div>
            <p className="eyebrow eyebrow--ink">
              <span className="eyebrow__dot" />
              {t.home.tradeEyebrow}
            </p>
            <h2>
              {t.home.tradeLine1}
              <br />
              {t.home.tradeLine2} <em>{t.home.tradeEm}</em>
            </h2>
            <p>{t.home.tradeLede}</p>
          </div>
          <div className="trade__side">
            <ul>
              <li>{t.home.trade1}</li>
              <li>{t.home.trade2}</li>
              <li>{t.home.trade3}</li>
              <li>{t.home.trade4}</li>
            </ul>
            <a
              className="btn btn--ink"
              href={waLink('Hi MyGliderStories! I own a pet shop and would like trade details. My shop is:')}
              target="_blank"
              rel="noreferrer"
            >
              {t.home.tradeCta} <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section id="faq" className="section faq-section">
        <div className="shell faq-section__grid">
          <div className="faq-section__intro">
            <SectionHead
              eyebrow={t.home.faqEyebrow}
              title={
                <>
                  {t.home.faqLine1}
                  <br />
                  {t.home.faqLine2} <em>{t.home.faqEm}</em>
                </>
              }
              lede={t.home.faqLede}
            />
            <a
              className="text-link"
              href={waLink('Hi MyGliderStories! I have a question before booking.')}
              target="_blank"
              rel="noreferrer"
            >
              {t.home.faqAsk} <Arrow />
            </a>
          </div>
          <Reveal className="faq-section__list" delay={80}>
            <FaqList items={faqs.slice(0, 6).map((faq) => ({ q: say(faq.q), a: say(faq.a) }))} />
          </Reveal>
        </div>
      </section>

      <section id="book" className="final-cta">
        <div className="final-cta__glow" aria-hidden="true" />
        <Sparkles tone="white" count={8} />
        <div className="shell final-cta__inner">
          <Reveal>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" />
              {t.home.finalEyebrow}
            </p>
            <h2>
              {t.home.finalLine1}
              <br />
              {t.home.finalLine2} <em>{t.home.finalEm}</em>
            </h2>
            <p className="final-cta__lede">{t.home.finalLede}</p>
            <div className="final-cta__actions">
              <button type="button" className="btn btn--amber" onClick={openQuickBook}>
                {t.common.bookAppointment} <Arrow />
              </button>
              <a className="btn btn--ghost" href={`tel:+${BRAND.whatsapp}`}>
                {BRAND.whatsappDisplay}
              </a>
            </div>
          </Reveal>
          <div className="final-cta__orbit" aria-hidden="true">
            <span className="final-cta__moon" />
            <span className="final-cta__ring final-cta__ring--1" />
            <span className="final-cta__ring final-cta__ring--2" />
            <span className="final-cta__ring final-cta__ring--3" />
          </div>
        </div>
      </section>
    </div>
  )
}
