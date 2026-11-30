import { Link } from 'react-router-dom'
import { ChapterRail, type Chapter } from '../components/ChapterRail'
import { openQuickBook } from '../components/QuickBook'
import { Reveal } from '../components/Reveal'
import { Marquee } from '../components/Marquee'
import { Sparkles } from '../components/Sparkles'
import { TiltCard } from '../components/TiltCard'
import { Arrow, FaqList, SectionHead } from '../components/ui'
import { BRAND, boardingPerks, careSteps, faqs, products, services, testimonials, waLink } from '../data/content'
import { scrollToId, useParallax } from '../lib/hooks'
import { asset } from '../lib/asset'

const chapters: Chapter[] = [
  { id: 'top', label: 'Studio' },
  { id: 'intro', label: 'Why us' },
  { id: 'care', label: 'Care' },
  { id: 'visit', label: 'A visit' },
  { id: 'hotel', label: 'Hotel' },
  { id: 'pantry', label: 'Pantry' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'notes', label: 'Kind words' },
  { id: 'faq', label: 'FAQ' },
  { id: 'book', label: 'Book' },
]

const marqueeItems = [
  'Gentle nail trims',
  'Pantry restocked weekly',
  'Overnight boarding',
  'Nightly photo updates',
  'One family at a time',
  'Birds welcome',
  'Taman Klang Utama · Klang',
]

const stats = [
  { value: BRAND.followers, label: 'Glider parents following' },
  { value: '2019', label: 'First soft file, first trim' },
  { value: 'RM 15', label: 'Grooming, per glider' },
  { value: '1', label: 'Family in the studio at a time' },
]

export default function Home() {
  const collageRef = useParallax<HTMLImageElement>(-0.05)
  const galleryRef = useParallax<HTMLImageElement>(0.06)

  return (
    <div className="home-snap">
      <ChapterRail chapters={chapters} />

      <section id="top" className="hero">
        <div className="hero__media">
          <img
            src={asset('/images/hero-glider-wide.jpg')}
            alt="A sugar glider gripping a eucalyptus branch in the dark"
          />
          <span className="hero__sweep" aria-hidden="true" />
        </div>
        <div className="hero__wash" aria-hidden="true" />
        <Sparkles className="hero__sparkles" />

        <div className="shell hero__frame">
          <Reveal as="div" className="hero__top" variant="blur">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" />
              Klang, Selangor · Appointment only
            </p>
            <span className="hero__est">{BRAND.followers} glider parents · since 2019</span>
          </Reveal>

          <div className="hero__title-block">
            <h1 className="hero__title">
              <span className="hero__line">
                <span>Small paws,</span>
              </span>
              <span className="hero__line">
                <span>
                  big <em>stories.</em>
                </span>
              </span>
            </h1>
            <div className="hero__bottom">
              <Reveal as="p" className="hero__lede" variant="blur" delay={220}>
                Gentle nail trims, a pantry built for nocturnal appetites, and a quiet hotel for the
                nights you are away — one appointment at a time.
              </Reveal>
              <Reveal className="hero__actions" variant="zoom" delay={320}>
                <button type="button" className="btn btn--amber" onClick={openQuickBook}>
                  Book an appointment <Arrow />
                </button>
                <a
                  className="btn btn--ghost"
                  href={waLink('Hi MyGliderStories! I would like to order from the pantry.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  Order from the pantry
                </a>
              </Reveal>
            </div>
          </div>
        </div>

        <div className="hero__bar">
          <div className="shell hero__bar-inner">
            <span>Nail trims</span>
            <span>Food &amp; snacks</span>
            <span>Hotel &amp; boarding</span>
            <span>Birds welcome</span>
            <button type="button" className="hero__scroll" onClick={() => scrollToId('care')}>
              Explore the studio <Arrow />
            </button>
          </div>
        </div>
      </section>

      <Marquee items={marqueeItems} />

      <section className="stats-band" aria-label="The studio in numbers">
        <div className="shell stats-band__grid">
          {stats.map((stat) => (
            <Reveal className="stat" key={stat.label}>
              <p className="stat__value">{stat.value}</p>
              <p className="stat__label">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="intro" className="section intro">
        <div className="shell intro__grid">
          <Reveal className="intro__media" variant="scale">
            <div className="intro__frame">
              <img ref={collageRef} src={asset('/images/glider-portrait.jpg')} alt="Close-up of a sugar glider's face in low light" loading="lazy" />
              <div className="intro__tag">
                <span>Our promise</span>
                <strong>No sedation. No scruffing. No rush.</strong>
              </div>
            </div>
          </Reveal>

          <div className="intro__copy">
            <SectionHead
              eyebrow="Why a studio, not a counter"
              title={
                <>
                  Care that starts where the <em>pet shop ends.</em>
                </>
              }
              lede="Most gliders meet a bright table, a queue of other animals and hands they have never met. We built the opposite: one appointment at a time, dim lights, warm towels, and a keeper who knows their name."
            />
            <Reveal className="intro__list" delay={120}>
              <div className="mini-row">
                <span className="mini-row__num">01</span>
                <div>
                  <h3>One family at a time</h3>
                  <p>The studio is closed to walk-ins, so your glider never waits behind a barking dog.</p>
                </div>
              </div>
              <div className="mini-row">
                <span className="mini-row__num">02</span>
                <div>
                  <h3>Notes that travel</h3>
                  <p>Weight, nails and appetite are logged for every visit — a small history of a small animal.</p>
                </div>
              </div>
              <div className="mini-row">
                <span className="mini-row__num">03</span>
                <div>
                  <h3>Food we would feed our own</h3>
                  <p>Small batches, clear labels, and honest advice when something is out of stock.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <Link to="/story" className="text-link">
                Read our story <Arrow />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="care" className="section services">
        <div className="shell">
          <SectionHead
            eyebrow="What we do"
            title={
              <>
                Three small services,
                <br />
                done <em>properly.</em>
              </>
            }
            action={
              <Link to="/services" className="btn btn--outline-dark">
                Care details &amp; rates <Arrow />
              </Link>
            }
          />

          <div className="service-grid">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 90} variant="up">
                <TiltCard className="service-card-wrap">
                  <article className={`service-card service-card--${service.tone}`}>
                    <div className="service-card__media">
                      <img src={service.image} alt={service.imageAlt} loading="lazy" />
                      <span className="service-card__index">0{index + 1}</span>
                    </div>
                    <div className="service-card__body">
                      <p className="service-card__tag">{service.tagline}</p>
                      <h3>{service.name}</h3>
                      <p className="service-card__desc">{service.description}</p>
                      <ul className="service-card__list">
                        {service.includes.slice(0, 3).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <div className="service-card__foot">
                        <div>
                          <strong>{service.price}</strong>
                          <span>{service.unit}</span>
                        </div>
                        <Link to="/book" className="round-link" aria-label={`Book ${service.name}`}>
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
              A visit, in three parts
            </p>
            <h2>
              Twenty minutes of <em>their</em> time.
            </h2>
            <p className="care-story__lede">
              A trim is a tiny thing. The way it is done is everything — so here is exactly what happens
              between your hello and your goodbye.
            </p>
            <div className="care-story__photo">
              <img src={asset('/images/glider-branch.jpg')} alt="A sugar glider climbing a eucalyptus branch after dark" loading="lazy" />
            </div>
            <span className="care-story__caption">One paw at a time, on their terms</span>
          </div>

          <div className="care-story__steps">
            {careSteps.map((step) => (
              <Reveal key={step.numeral} as="article" className="care-step" variant="up">
                <span className="care-step__numeral">{step.numeral}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <span className="care-step__line" aria-hidden="true" />
              </Reveal>
            ))}
            <Reveal className="care-story__cta" delay={80}>
              <p>Nervous glider? Tell us before you arrive — we will book the quietest slot of the day.</p>
              <Link to="/book" className="btn btn--amber">
                Book a grooming slot <Arrow />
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
                Hotel &amp; boarding
              </p>
              <h2>
                A soft landing
                <br />
                while you <em>travel.</em>
              </h2>
              <p>
                Nine nights or one, they keep their routine: fresh food at dusk, nightly playtime, and a
                photo on your phone before we lock up. Enclosures are private, cleaned twice a day, and set
                away from the grooming room.
              </p>
              <div className="hotel-teaser__perks">
                {boardingPerks.map((perk) => (
                  <div key={perk.title}>
                    <h3>{perk.title}</h3>
                    <p>{perk.body}</p>
                  </div>
                ))}
              </div>
              <div className="hotel-teaser__actions">
                <Link to="/boarding" className="btn btn--cream">
                  See the hotel <Arrow />
                </Link>
                <a
                  className="hotel-teaser__rate"
                  href={waLink('Hi MyGliderStories! I would like a boarding quote. My travel dates are:')}
                  target="_blank"
                  rel="noreferrer"
                >
                  from <strong>RM 18</strong> / glider / night
                </a>
              </div>
            </div>
            <div className="hotel-teaser__media">
              <img src={asset('/images/bonding-pouch.jpg')} alt="A sugar glider tucked inside a red fleece travel pouch" loading="lazy" />
              <div className="hotel-teaser__note">
                <span className="hotel-teaser__note-dot" />
                <div>
                  <strong>Tonight at the hotel</strong>
                  <p>“Both boys ate everything. Video attached — Milo is on the wheel again.”</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pantry" className="section pantry-preview">
        <div className="shell">
          <SectionHead
            eyebrow="The pantry"
            title={
              <>
                Food for the hours
                <br />
                they are <em>awake.</em>
              </>
            }
            lede="Small batches, honest labels, and a portion guide with your first order. Pick up at the studio or ask us to arrange delivery."
            action={
              <Link to="/pantry" className="btn btn--outline-dark">
                Shop the pantry <Arrow />
              </Link>
            }
          />
          <div className="product-preview">
            {products.slice(0, 3).map((product, index) => (
              <Reveal key={product.id} delay={index * 80}>
                <Link to="/pantry" className="preview-card">
                  <div className="preview-card__media">
                    <img src={product.image} alt={product.name} loading="lazy" />
                    {product.badge && <span className="badge">{product.badge}</span>}
                  </div>
                  <div className="preview-card__body">
                    <span className="preview-card__cat">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>{product.blurb}</p>
                    <div className="preview-card__foot">
                      <strong>RM {product.price}</strong>
                      <span>{product.size}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="section gallery">
        <div className="shell">
          <SectionHead
            eyebrow="From the studio"
            title={
              <>
                Nights, noses and
                <br />
                small <em>milestones.</em>
              </>
            }
            action={
              <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="btn btn--outline-dark">
                {BRAND.instagramHandle} <Arrow />
              </a>
            }
          />
          <div className="gallery__grid">
            <Reveal variant="scale" className="gallery__item">
              <img src={asset('/images/real-bike.jpg')} alt="A sugar glider in a tiny helmet sitting on a toy motorbike" loading="lazy" />
              <span>Helmet on, engine off</span>
            </Reveal>
            <Reveal variant="scale" delay={80} className="gallery__item">
              <img src={asset('/images/real-pair.jpg')} alt="Two sugar gliders climbing side by side, dark dorsal stripes and pink paws visible" loading="lazy" />
              <span>Double act</span>
            </Reveal>
            <Reveal variant="scale" delay={160} className="gallery__item">
              <img ref={galleryRef} src={asset('/images/hero-glider.jpg')} alt="A sugar glider gripping a eucalyptus branch after dark" loading="lazy" />
              <span>After lights out</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="notes" className="section testimonials">
        <div className="shell">
          <SectionHead
            eyebrow="Kind words"
            title={
              <>
                Notes from
                <br />
                the <em>pouch.</em>
              </>
            }
            align="center"
          />
          <div className="quote-grid">
            {testimonials.map((testimonial, index) => (
              <Reveal as="figure" className={`quote quote--${index + 1}`} key={testimonial.name} delay={index * 90}>
                <span className="quote__mark" aria-hidden="true">
                  “
                </span>
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.detail}</span>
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
              For pet shops, breeders &amp; groomers
            </p>
            <h2>
              Stock the pantry.
              <br />
              Host a <em>grooming day.</em>
            </h2>
            <p>
              We supply small pet shops and breeders across the Klang Valley with glider staples, nectar
              and calcium support — plus pop-up grooming days for your customers. Trade pricing, clear
              labels and restock reminders, without a minimum order.
            </p>
          </div>
          <div className="trade__side">
            <ul>
              <li>Wholesale pantry boxes</li>
              <li>In-store grooming days</li>
              <li>Staff care briefing</li>
              <li>No minimum order</li>
            </ul>
            <a
              className="btn btn--ink"
              href={waLink('Hi MyGliderStories! I own a pet shop and would like trade details. My shop is:')}
              target="_blank"
              rel="noreferrer"
            >
              Ask for trade rates <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section id="faq" className="section faq-section">
        <div className="shell faq-section__grid">
          <div className="faq-section__intro">
            <SectionHead
              eyebrow="Before you book"
              title={
                <>
                  Small questions,
                  <br />
                  answered <em>honestly.</em>
                </>
              }
              lede="Still unsure about something? Send a message — a real person replies, usually within a few hours."
            />
            <a
              className="text-link"
              href={waLink('Hi MyGliderStories! I have a question before booking.')}
              target="_blank"
              rel="noreferrer"
            >
              Ask us on WhatsApp <Arrow />
            </a>
          </div>
          <Reveal className="faq-section__list" delay={80}>
            <FaqList items={faqs.slice(0, 6)} />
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
              Their story continues
            </p>
            <h2>
              Bring them by.
              <br />
              We will take it <em>from there.</em>
            </h2>
            <p className="final-cta__lede">
              Appointments are confirmed on WhatsApp, usually within a few hours. Tell us their name, their
              age and what they need — we will find a quiet slot.
            </p>
            <div className="final-cta__actions">
              <button type="button" className="btn btn--amber" onClick={openQuickBook}>
                Book an appointment <Arrow />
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
