import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { Sparkles } from '../components/Sparkles'
import { Arrow, FaqList, SectionHead } from '../components/ui'
import { boardingChecklist, boardingPerks, faqs, waLink } from '../data/content'
import { asset } from '../lib/asset'

const rates = [
  {
    label: 'Sugar glider · food provided',
    detail: 'Private enclosure, two meals a day, evening photo or video',
    price: 'RM 18',
    unit: 'per glider / night',
  },
  {
    label: 'Sugar glider · you bring their food',
    detail: 'Same stay, their usual food and supplements',
    price: 'RM 15',
    unit: 'per glider / night',
  },
  {
    label: 'Special care',
    detail: 'Pregnancy, medication or a special diet',
    price: 'Quoted',
    unit: 'after we chat',
  },
  {
    label: 'Bird boarding',
    detail: 'Separate bird room, own lighting schedule',
    price: 'Ask',
    unit: 'quoted on request',
  },
]

const hotelFaqs = faqs.filter((faq) => ['Do you board birds too?', 'Do I need to bring my cage?', 'How do I pay?', 'Do I need an appointment?'].includes(faq.q))

export default function Boarding() {
  return (
    <>
      <section className="page-hero page-hero--hotel">
        <div className="shell page-hero__split">
          <div className="page-hero__inner">
          <Reveal as="p" className="eyebrow eyebrow--light" variant="fade">
            <span className="eyebrow__dot" />
            Hotel &amp; boarding · 2-night minimum
          </Reveal>
          <Reveal delay={60}>
            <h1>
              A quiet room
              <br />
              for the <em>night shift.</em>
            </h1>
          </Reveal>
          <Reveal as="p" className="page-hero__lede" delay={140}>
            Your glider sleeps through your flight, wakes up to fresh food, and gets a photo on your phone
            before we lock up. Private enclosures, one family at a time.
          </Reveal>
          <Reveal className="page-hero__actions" delay={200}>
            <Link to="/book?service=boarding" className="btn btn--amber">
              Request a stay <Arrow />
            </Link>
            <a
              className="btn btn--ghost"
              href={waLink('Hi MyGliderStories! I need a boarding quote. Travel dates:')}
              target="_blank"
              rel="noreferrer"
            >
              Ask for dates
            </a>
            </Reveal>
          </div>
          <Reveal as="figure" className="page-hero__media" variant="scale" delay={120}>
            <img
              src={asset('/images/glider-pouch.jpg')}
              alt="A sugar glider peeking out of its fleece pouch, hanging on the bars of its own cage"
            />
            <figcaption>Her own cage, her own pouch — in a room kept quiet</figcaption>
          </Reveal>
        </div>
        <Sparkles tone="white" count={6} />
      </section>

      <section className="section hotel-perks">
        <div className="shell">
          <SectionHead
            eyebrow="How a stay works"
            title={
              <>
                Small hotel,
                <br />
                serious <em>routine.</em>
              </>
            }
            lede="No cages stacked in a corridor. No shared air with a grooming queue. Just a quiet room, a night-time schedule and a keeper who sends proof."
          />
          <div className="hotel-perks__grid">
            {boardingPerks.map((perk, index) => (
              <Reveal className="hotel-perk" key={perk.title} delay={index * 70}>
                <span className="hotel-perk__num">0{index + 1}</span>
                <h3>{perk.title}</h3>
                <p>{perk.body}</p>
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
              Every evening
            </p>
            <h2>
              Proof, not
              <br />
              <em>promises.</em>
            </h2>
            <p>
              At around 9pm — once the room is fed, watered and checked — a message lands on your phone.
              A photo, a line about appetite, and anything we noticed. If something worries us, we call.
            </p>
            <ul className="tick-list">
              <li>
                <span aria-hidden="true">✦</span>
                Weight logged on arrival and departure
              </li>
              <li>
                <span aria-hidden="true">✦</span>
                Supplements and medication followed to your notes
              </li>
              <li>
                <span aria-hidden="true">✦</span>
                Same keeper for the whole stay wherever possible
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
                  <p>Night 3 — both ate everything. Milo did 40 laps on the wheel. Video below 🎥</p>
                  <span className="bubble__time">9:04 pm</span>
                </div>
                <div className="bubble bubble--out">
                  <p>Thank you! He looks so happy. See you Sunday.</p>
                  <span className="bubble__time">9:11 pm</span>
                </div>
                <div className="bubble bubble--in">
                  <p>Sunday 6pm works. We will have their pouch packed and ready. 🐿️</p>
                  <span className="bubble__time">9:12 pm</span>
                </div>
              </div>
            </div>
            <span className="hotel-update__caption">An actual nightly update · sample</span>
          </Reveal>
        </div>
      </section>

      <section className="section hotel-rates">
        <div className="shell">
          <SectionHead
            eyebrow="Rates"
            title={
              <>
                Simple rates,
                <br />
                <em>no surprises.</em>
              </>
            }
            lede="Rates are per night with a two-night minimum. Food is included at RM 18; bring their own food and the night is RM 15. Two meals a day, air conditioning and a video update are always included."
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
          <p className="rate-note">
            Long stays: 10 nights or more, ask about the weekly rate. Peak holidays are booked early — a
            deposit holds your dates.
          </p>
        </div>
      </section>

      <section className="section hotel-checklist">
        <div className="shell hotel-checklist__grid">
          <Reveal className="hotel-checklist__media" variant="left">
            <img src={asset('/images/bonding-pouch.jpg')} alt="A sugar glider curled inside a red mesh travel pouch" loading="lazy" />
            <div className="hotel-checklist__tag">Bring the smelly pouch. It helps.</div>
          </Reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow__dot" />
              Packing list
            </p>
            <h2>What to bring</h2>
            <ol className="packing">
              {boardingChecklist.map((item, index) => (
                <li key={item}>
                  <span>0{index + 1}</span>
                  {item}
                </li>
              ))}
            </ol>
            <div className="hotel-checklist__actions">
              <Link to="/book?service=boarding" className="btn btn--amber">
                Request a stay <Arrow />
              </Link>
              <a
                className="text-link"
                href={waLink('Hi MyGliderStories! A question about boarding:')}
                target="_blank"
                rel="noreferrer"
              >
                Ask before you book
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section faq-section faq-section--cream">
        <div className="shell faq-section__grid">
          <div className="faq-section__intro">
            <SectionHead
              eyebrow="Hotel questions"
              title="The details owners ask about."
            />
            <Link to="/services#faq" className="text-link">
              All care questions <Arrow />
            </Link>
          </div>
          <FaqList items={hotelFaqs} />
        </div>
      </section>
    </>
  )
}
