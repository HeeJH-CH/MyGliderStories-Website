import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { Sparkles } from '../components/Sparkles'
import { Arrow, FaqList, SectionHead } from '../components/ui'
import { BRAND, careMenu, faqs, foodMenu, meatballMenu, services, waLink } from '../data/content'
import { asset } from '../lib/asset'

const aftercare = [
  {
    title: 'Keep the fleece coming',
    body: 'Freshly filed nails still catch on loose threads. Check pouches and hammocks for loops before bedtime.',
  },
  {
    title: 'Watch the landing',
    body: 'If they slip on smooth surfaces for more than a day or seem tender on a paw, message us — a re-check is free within a week.',
  },
  {
    title: 'Book the next one now',
    body: 'Three to four weeks is the sweet spot. We will note the date and send a reminder the week before.',
  },
]

export default function Services() {
  return (
    <>
      <section className="page-hero page-hero--care">
        <div className="shell page-hero__inner">
          <Reveal as="p" className="eyebrow" variant="fade">
            <span className="eyebrow__dot" />
            Care menu · Studio rates
          </Reveal>
          <Reveal delay={60}>
            <h1>
              Gentle hands,
              <br />
              <em>tiny</em> nails.
            </h1>
          </Reveal>
          <Reveal as="p" className="page-hero__lede" delay={140}>
            Nail cutting from RM 12, main food from RM 10 and hotel nights from RM 15. Everything below
            happens in a dim, quiet room — and every visit ends with a note you can keep.
          </Reveal>
          <Reveal className="page-hero__meta" delay={200}>
            <span>Appointment only</span>
            <span>·</span>
            <span>Prices confirmed on WhatsApp</span>
            <span>·</span>
            <span>{BRAND.location}</span>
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
              <img src={service.image} alt={service.imageAlt} loading="lazy" />
              <div className="service-detail__price">
                <span>{service.price}</span>
                <em>{service.unit}</em>
              </div>
            </Reveal>
            <div className="service-detail__copy">
              <p className="eyebrow">
                <span className="eyebrow__dot" />
                {service.tagline}
              </p>
              <h2>{service.name}</h2>
              <p className="service-detail__lede">{service.description}</p>
              <ul className="tick-list">
                {service.includes.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true">✦</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="service-detail__meta">
                <div>
                  <span>Session</span>
                  <strong>{service.duration}</strong>
                </div>
                <div>
                  <span>Booking</span>
                  <strong>WhatsApp confirmed</strong>
                </div>
              </div>
              <div className="service-detail__actions">
                <Link to="/book" className="btn btn--amber">
                  Book {service.name.split(' ')[0].toLowerCase()} <Arrow />
                </Link>
                <a
                  className="text-link"
                  href={waLink(`Hi MyGliderStories! I would like to ask about ${service.name.toLowerCase()}.`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ask a question
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section id="menu" className="section menu-section">
        <div className="shell">
          <SectionHead
            eyebrow="Full menu · Current rates"
            title={
              <>
                The whole menu,
                <br />
                <em>openly.</em>
              </>
            }
            lede="Small or large, basic or with chicken, plus the extras you can mix into the batch. Prices are per tub; nothing is added at checkout."
          />
          <div className="menu-grid">
            {foodMenu.map((group, index) => (
              <Reveal className="menu-card" key={group.id} delay={index * 70}>
                <header className="menu-card__head">
                  <h3>{group.title}</h3>
                  <span>{group.note}</span>
                </header>
                <div className="menu-card__columns">
                  <span>{group.columns[0]}</span>
                  <span>{group.columns[1]}</span>
                </div>
                <ul className="menu-card__rows">
                  {group.rows.map((row) => (
                    <li key={row.label}>
                      <span>{row.label}</span>
                      <em>{row.small}</em>
                      <strong>{row.large}</strong>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
            <Reveal className="menu-card" delay={140}>
              <header className="menu-card__head">
                <h3>Snacks · meatball</h3>
                <span>Chicken, boiled then frozen</span>
              </header>
              <div className="menu-card__columns">
                <span>50 g</span>
                <span>100 g</span>
              </div>
              <ul className="menu-card__rows">
                {meatballMenu.map((row) => (
                  <li key={row.flavour}>
                    <span>
                      {row.flavour} <i>{row.detail}</i>
                    </span>
                    <em>{row.small}</em>
                    <strong>{row.large}</strong>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <p className="menu-note">
            Customise menu: every extra fruit or veg + RM 5. Calcium, multivitamin and Ensure are mixed into
            your batch — we do not sell them as separate powders.
          </p>

          <div className="care-menu">
            {careMenu.map((item) => (
              <div className="care-menu__row" key={item.label}>
                <div>
                  <h4>{item.label}</h4>
                  <p>{item.detail}</p>
                </div>
                <div className="care-menu__price">
                  <strong>{item.price}</strong>
                  <span>{item.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section aftercare">
        <div className="shell">
          <SectionHead
            eyebrow="After the appointment"
            title={
              <>
                The part that happens
                <br />
                at <em>home.</em>
              </>
            }
            lede="A trim is only as good as the week that follows it. Three small things make the next visit easier."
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
              Trade &amp; pet shops
            </p>
            <h2>
              Your shelves,
              <br />
              our <em>pantry.</em>
            </h2>
            <p className="trade-detail__lede">
              We work with independent pet shops, breeders and groomers who want a reliable glider range
              without tying up cash in stock that expires. Order small, restock often, and send your
              customers to us for nail cutting when they need it.
            </p>
            <div className="trade-detail__cols">
              <div>
                <h3>What we supply</h3>
                <ul>
                  <li>Frozen main food — basic &amp; chicken series</li>
                  <li>Chicken meatballs — ORI, RED, PURPLE</li>
                  <li>Counter displays &amp; portion cards</li>
                </ul>
              </div>
              <div>
                <h3>What we run</h3>
                <ul>
                  <li>In-store grooming days</li>
                  <li>Staff care briefings</li>
                  <li>Customer starter workshops</li>
                </ul>
              </div>
            </div>
            <a
              className="btn btn--amber"
              href={waLink(
                'Hi MyGliderStories! I would like trade details. My shop name and location:',
              )}
              target="_blank"
              rel="noreferrer"
            >
              Ask for trade rates <Arrow />
            </a>
          </div>
          <Reveal className="trade-detail__media" variant="scale">
            <img src={asset('/images/food-prep.jpg')} alt="Four tubs of freshly blended main food, poured and ready for the freezer" loading="lazy" />
            <div className="trade-detail__badge">
              <strong>No minimum order</strong>
              <span>Restock reminders included</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="section faq-section">
        <div className="shell faq-section__grid">
          <div className="faq-section__intro">
            <SectionHead
              eyebrow="Questions"
              title={
                <>
                  Everything else,
                  <br />
                  in <em>plain words.</em>
                </>
              }
              lede="If your question is not here, message us. We would rather answer twice than have you guess."
            />
            <a
              className="text-link"
              href={waLink('Hi MyGliderStories! I have a question about care.')}
              target="_blank"
              rel="noreferrer"
            >
              Message the studio <Arrow />
            </a>
          </div>
          <Reveal className="faq-section__list" delay={80}>
            <FaqList items={faqs} />
          </Reveal>
        </div>
      </section>

      <section className="mini-cta">
        <div className="shell mini-cta__inner">
          <div>
            <h2>Ready when they are.</h2>
            <p>Pick a day, tell us about your glider, and we will confirm the quietest slot.</p>
          </div>
          <Link to="/book" className="btn btn--amber">
            Book an appointment <Arrow />
          </Link>
        </div>
      </section>
    </>
  )
}
