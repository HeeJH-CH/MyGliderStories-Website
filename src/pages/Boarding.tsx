import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { Sparkles } from '../components/Sparkles'
import { Arrow, FaqList, SectionHead } from '../components/ui'
import { boardingChecklist, boardingPerks, faqs, waLink } from '../data/content'
import { asset } from '../lib/asset'
import { useLang } from '../lib/i18n'

export default function Boarding() {
  const { t, say } = useLang()

  const rates = [
    { label: t.boarding.rate1, detail: t.boarding.rate1Detail, price: 'RM 18', unit: t.common.perNight },
    { label: t.boarding.rate2, detail: t.boarding.rate2Detail, price: 'RM 15', unit: t.common.perNight },
    {
      label: t.boarding.rate3,
      detail: t.boarding.rate3Detail,
      price: t.boarding.quoted,
      unit: t.boarding.afterChat,
    },
    {
      label: t.boarding.rate4,
      detail: t.boarding.rate4Detail,
      price: t.boarding.ask,
      unit: t.boarding.onRequest,
    },
  ]

  const hotelFaqs = faqs
    .filter((faq) => ['birds', 'cage', 'appointment', 'pay'].includes(faq.id))
    .map((faq) => ({ q: say(faq.q), a: say(faq.a) }))

  return (
    <>
      <section className="page-hero page-hero--hotel">
        <div className="shell page-hero__split">
          <div className="page-hero__inner">
            <Reveal as="p" className="eyebrow eyebrow--light" variant="fade">
              <span className="eyebrow__dot" />
              {t.boarding.eyebrow}
            </Reveal>
            <Reveal delay={60}>
              <h1>
                {t.boarding.line1}
                <br />
                {t.boarding.line2} <em>{t.boarding.line3}</em>
              </h1>
            </Reveal>
            <Reveal as="p" className="page-hero__lede" delay={140}>
              {t.boarding.lede}
            </Reveal>
            <Reveal className="page-hero__actions" delay={200}>
              <Link to="/book?service=hotel" className="btn btn--amber">
                {t.boarding.request} <Arrow />
              </Link>
              <a
                className="btn btn--ghost"
                href={waLink('Hi MyGliderStories! I need a boarding quote. Travel dates:')}
                target="_blank"
                rel="noreferrer"
              >
                {t.boarding.askDates}
              </a>
            </Reveal>
          </div>
          <Reveal as="figure" className="page-hero__media" variant="scale" delay={120}>
            <img
              src={asset('/images/glider-pouch.jpg')}
              alt={say({
                en: 'A sugar glider peeking out of its fleece pouch, hanging on the bars of its own cage',
                ms: 'Sugar glider mengintai dari pouch fleece, bergantung pada jeriji kandangnya sendiri',
                zh: '蜜袋鼯从绒布睡袋探出头，挂在自家笼子的铁枝上',
              })}
            />
            <figcaption>{t.boarding.caption}</figcaption>
          </Reveal>
        </div>
        <Sparkles tone="white" count={6} />
      </section>

      <section className="section hotel-perks">
        <div className="shell">
          <SectionHead
            eyebrow={t.boarding.perksEyebrow}
            title={
              <>
                {t.boarding.perksLine1}
                <br />
                {t.boarding.perksLine2} <em>{t.boarding.perksEm}</em>
              </>
            }
            lede={t.boarding.perksLede}
          />
          <div className="hotel-perks__grid">
            {boardingPerks.map((perk, index) => (
              <Reveal className="hotel-perk" key={say(perk.title)} delay={index * 70}>
                <span className="hotel-perk__num">0{index + 1}</span>
                <h3>{say(perk.title)}</h3>
                <p>{say(perk.body)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section hotel-update">
        <div className="shell hotel-update__grid">
          <div className="hotel-update__copy">
            <p className="eyebrow">
              <span className="eyebrow__dot" />
              {t.boarding.updateEyebrow}
            </p>
            <h2>
              {t.boarding.updateLine1}
              <br />
              <em>{t.boarding.updateEm}</em>
            </h2>
            <p>{t.boarding.updateBody}</p>
            <ul className="tick-list">
              <li>
                <span aria-hidden="true">✦</span>
                {t.boarding.update1}
              </li>
              <li>
                <span aria-hidden="true">✦</span>
                {t.boarding.update2}
              </li>
              <li>
                <span aria-hidden="true">✦</span>
                {t.boarding.update3}
              </li>
            </ul>
          </div>
          <Reveal className="hotel-update__phone" variant="scale">
            <div className="phone">
              <div className="phone__bar">
                <span>9:04 pm</span>
                <span>MyGliderStories</span>
                <span>▮▮</span>
              </div>
              <div className="phone__thread">
                <div className="bubble bubble--in">
                  <span className="bubble__name">MyGliderStories</span>
                  <p>{t.boarding.bubble1}</p>
                  <span className="bubble__time">9:04 pm</span>
                </div>
                <div className="bubble bubble--out">
                  <p>{t.boarding.bubble2}</p>
                  <span className="bubble__time">9:11 pm</span>
                </div>
                <div className="bubble bubble--in">
                  <p>{t.boarding.bubble3}</p>
                  <span className="bubble__time">9:12 pm</span>
                </div>
              </div>
            </div>
            <span className="hotel-update__caption">{t.boarding.updateCaption}</span>
          </Reveal>
        </div>
      </section>

      <section className="section hotel-rates">
        <div className="shell">
          <SectionHead
            eyebrow={t.boarding.ratesEyebrow}
            title={
              <>
                {t.boarding.ratesLine1}
                <br />
                <em>{t.boarding.ratesEm}</em>
              </>
            }
            lede={t.boarding.ratesLede}
          />
          <div className="rate-table">
            {rates.map((rate, index) => (
              <Reveal className="rate-row" key={rate.label} delay={index * 60}>
                <div className="rate-row__label">
                  <h3>{rate.label}</h3>
                  <p>{rate.detail}</p>
                </div>
                <div className="rate-row__price">
                  <strong>{rate.price}</strong>
                  <span>{rate.unit}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="rate-note">{t.boarding.rateNote}</p>
        </div>
      </section>

      <section className="section hotel-checklist">
        <div className="shell hotel-checklist__grid">
          <Reveal className="hotel-checklist__media" variant="left">
            <img
              src={asset('/images/bonding-pouch.jpg')}
              alt={say({
                en: 'A sugar glider curled inside a red mesh travel pouch',
                ms: 'Sugar glider bergulung dalam pouch perjalanan mesh merah',
                zh: '蜜袋鼯蜷在红色网布外出袋里',
              })}
              loading="lazy"
            />
            <div className="hotel-checklist__tag">{t.boarding.checklistTag}</div>
          </Reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow__dot" />
              {t.boarding.checklistEyebrow}
            </p>
            <h2>{t.boarding.checklistTitle}</h2>
            <ol className="packing">
              {boardingChecklist.map((item, index) => (
                <li key={say(item)}>
                  <span>0{index + 1}</span>
                  {say(item)}
                </li>
              ))}
            </ol>
            <div className="hotel-checklist__actions">
              <Link to="/book?service=hotel" className="btn btn--amber">
                {t.boarding.request} <Arrow />
              </Link>
              <a
                className="text-link"
                href={waLink('Hi MyGliderStories! A question about boarding:')}
                target="_blank"
                rel="noreferrer"
              >
                {t.boarding.askBefore}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section faq-section faq-section--cream">
        <div className="shell faq-section__grid">
          <div className="faq-section__intro">
            <SectionHead eyebrow={t.boarding.faqEyebrow} title={t.boarding.faqTitle} />
            <Link to="/services#faq" className="text-link">
              {t.boarding.allFaq} <Arrow />
            </Link>
          </div>
          <FaqList items={hotelFaqs} />
        </div>
      </section>
    </>
  )
}
