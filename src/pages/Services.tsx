import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { Sparkles } from '../components/Sparkles'
import { Arrow, FaqList, SectionHead } from '../components/ui'
import { BRAND, careMenu, faqs, foodMenu, meatballMenu, services, waLink } from '../data/content'
import { asset } from '../lib/asset'
import { useLang } from '../lib/i18n'

export default function Services() {
  const { t, say } = useLang()

  const aftercare = [
    { title: t.services.after1, body: t.services.after1Body },
    { title: t.services.after2, body: t.services.after2Body },
    { title: t.services.after3, body: t.services.after3Body },
  ]

  return (
    <>
      <section className="page-hero page-hero--care">
        <div className="shell page-hero__inner">
          <Reveal as="p" className="eyebrow" variant="fade">
            <span className="eyebrow__dot" />
            {t.services.eyebrow}
          </Reveal>
          <Reveal delay={60}>
            <h1>
              {t.services.line1}
              <br />
              <em>{t.services.line2}</em> {t.services.line3}
            </h1>
          </Reveal>
          <Reveal as="p" className="page-hero__lede" delay={140}>
            {t.services.lede}
          </Reveal>
          <Reveal className="page-hero__meta" delay={200}>
            <span>{t.services.meta1}</span>
            <span>·</span>
            <span>{t.services.meta3}</span>
            <span>·</span>
            <span>{say(BRAND.location)}</span>
          </Reveal>
        </div>
        <div className="page-hero__orb page-hero__orb--1" aria-hidden="true" />
        <div className="page-hero__orb page-hero__orb--2" aria-hidden="true" />
        <Sparkles />
      </section>

      {services.map((service, index) => (
        <section className="section service-detail" key={service.id} id={service.id}>
          <div className={`shell service-detail__grid ${index % 2 === 1 ? 'is-reversed' : ''}`}>
            <Reveal className="service-detail__media" variant={index % 2 === 1 ? 'right' : 'left'}>
              <img src={service.image} alt={say(service.imageAlt)} loading="lazy" />
              <div className="service-detail__price">
                <span>{service.price}</span>
                <em>{say(service.unit)}</em>
              </div>
            </Reveal>
            <div className="service-detail__copy">
              <p className="eyebrow">
                <span className="eyebrow__dot" />
                {say(service.tagline)}
              </p>
              <h2>{say(service.name)}</h2>
              <p className="service-detail__lede">{say(service.description)}</p>
              <ul className="tick-list">
                {service.includes.map((item) => (
                  <li key={say(item)}>
                    <span aria-hidden="true">✦</span>
                    {say(item)}
                  </li>
                ))}
              </ul>
              <div className="service-detail__meta">
                <div>
                  <span>{t.services.session}</span>
                  <strong>{say(service.duration)}</strong>
                </div>
                <div>
                  <span>{t.services.booking}</span>
                  <strong>{t.services.bookingValue}</strong>
                </div>
              </div>
              <div className="service-detail__actions">
                <Link to="/book" className="btn btn--amber">
                  {t.services.bookThis} <Arrow />
                </Link>
                <a
                  className="text-link"
                  href={waLink(
                    `Hi MyGliderStories! I would like to ask about ${say(service.name)} (${service.price}).`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.services.ask}
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section id="menu" className="section menu-section">
        <div className="shell">
          <SectionHead
            eyebrow={t.services.menuEyebrow}
            title={
              <>
                {t.services.menuLine1}
                <br />
                <em>{t.services.menuLine2}</em>
              </>
            }
            lede={t.services.menuLede}
          />
          <div className="menu-grid">
            {foodMenu.map((group, index) => (
              <Reveal className="menu-card" key={group.id} delay={index * 70}>
                <header className="menu-card__head">
                  <h3>{say(group.title)}</h3>
                  <span>{say(group.note)}</span>
                </header>
                <div className="menu-card__columns">
                  <span>{group.columns[0]}</span>
                  <span>{group.columns[1]}</span>
                </div>
                <ul className="menu-card__rows">
                  {group.rows.map((row) => (
                    <li key={say(row.label)}>
                      <span>{say(row.label)}</span>
                      <em>{row.small}</em>
                      <strong>{row.large}</strong>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
            <Reveal className="menu-card" delay={140}>
              <header className="menu-card__head">
                <h3>{t.services.meatballTitle}</h3>
                <span>{t.services.meatballNote}</span>
              </header>
              <div className="menu-card__columns">
                <span>50 g</span>
                <span>100 g</span>
              </div>
              <ul className="menu-card__rows">
                {meatballMenu.map((row) => (
                  <li key={row.flavour}>
                    <span>
                      {row.flavour} <i>{say(row.detail)}</i>
                    </span>
                    <em>{row.small}</em>
                    <strong>{row.large}</strong>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <p className="menu-note">{t.services.menuNote}</p>

          <div className="care-menu">
            {careMenu.map((item) => (
              <div className="care-menu__row" key={say(item.label)}>
                <div>
                  <h4>{say(item.label)}</h4>
                  <p>{say(item.detail)}</p>
                </div>
                <div className="care-menu__price">
                  <strong>{say(item.price)}</strong>
                  <span>{say(item.unit)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section aftercare">
        <div className="shell">
          <SectionHead
            eyebrow={t.services.afterEyebrow}
            title={
              <>
                {t.services.afterLine1}
                <br />
                {t.services.afterLine2} <em>{t.services.afterEm}</em>
              </>
            }
            lede={t.services.afterLede}
          />
          <div className="aftercare__grid">
            {aftercare.map((item, index) => (
              <Reveal className="aftercare__card" key={item.title} delay={index * 80}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="trade" className="section trade-detail">
        <div className="shell trade-detail__grid">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__dot" />
              {t.services.tradeEyebrow}
            </p>
            <h2>
              {t.services.tradeLine1}
              <br />
              {t.services.tradeLine2} <em>{t.services.tradeEm}</em>
            </h2>
            <p className="trade-detail__lede">{t.services.tradeLede}</p>
            <div className="trade-detail__cols">
              <div>
                <h3>{t.services.supply}</h3>
                <ul>
                  <li>{t.services.supply1}</li>
                  <li>{t.services.supply2}</li>
                  <li>{t.services.supply3}</li>
                </ul>
              </div>
              <div>
                <h3>{t.services.run}</h3>
                <ul>
                  <li>{t.services.run1}</li>
                  <li>{t.services.run2}</li>
                  <li>{t.services.run3}</li>
                </ul>
              </div>
            </div>
            <a
              className="btn btn--amber"
              href={waLink('Hi MyGliderStories! I would like trade details. My shop name and location:')}
              target="_blank"
              rel="noreferrer"
            >
              {t.services.tradeCta} <Arrow />
            </a>
          </div>
          <Reveal className="trade-detail__media" variant="scale">
            <img
              src={asset('/images/food-prep-bowls.jpg')}
              alt={say({
                en: 'Bowls of chicken mince, beetroot blend and chopped greens on a kitchen counter, ready to be mixed',
                ms: 'Mangkuk ayam cincang, campuran beetroot dan sayur hijau di atas meja dapur, sedia dicampur',
                zh: '厨房台面上准备混合的鸡肉碎、红菜头泥与切好的青菜',
              })}
              loading="lazy"
            />
            <div className="trade-detail__badge">
              <strong>{t.services.badgeTitle}</strong>
              <span>{t.services.badgeSub}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="section faq-section">
        <div className="shell faq-section__grid">
          <div className="faq-section__intro">
            <SectionHead
              eyebrow={t.services.faqEyebrow}
              title={
                <>
                  {t.services.faqLine1}
                  <br />
                  {t.services.faqLine2} <em>{t.services.faqEm}</em>
                </>
              }
              lede={t.services.faqLede}
            />
            <a
              className="text-link"
              href={waLink('Hi MyGliderStories! I have a question about care.')}
              target="_blank"
              rel="noreferrer"
            >
              {t.services.faqAsk} <Arrow />
            </a>
          </div>
          <Reveal className="faq-section__list" delay={80}>
            <FaqList items={faqs.map((faq) => ({ q: say(faq.q), a: say(faq.a) }))} />
          </Reveal>
        </div>
      </section>

      <section className="mini-cta">
        <div className="shell mini-cta__inner">
          <div>
            <h2>{t.services.ctaTitle}</h2>
            <p>{t.services.ctaBody}</p>
          </div>
          <Link to="/book" className="btn btn--amber">
            {t.common.bookAppointment} <Arrow />
          </Link>
        </div>
      </section>
    </>
  )
}
