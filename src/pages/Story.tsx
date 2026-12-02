import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { Sparkles } from '../components/Sparkles'
import { Arrow, SectionHead } from '../components/ui'
import { BRAND, values, waLink } from '../data/content'
import { useParallax } from '../lib/hooks'
import { asset } from '../lib/asset'

const press = [
  {
    src: asset('/images/reviews-facebook.jpg'),
    label: 'Facebook reviews · 2020–2021',
    alt: 'Facebook recommendations for MyGliderStories from Xi Yue, Sann Gew and Wendy Gilders',
  },
  {
    src: asset('/images/food-cubes.jpg'),
    label: 'Main food · labelled and frozen',
    alt: 'Orange main-food cubes in a clear tub with the mygliderstories label on the lid',
  },
  {
    src: asset('/images/food-prep.jpg'),
    label: 'Main food · blended in small batches',
    alt: 'Four tubs of freshly blended main food, poured and ready for the freezer',
  },
  {
    src: asset('/images/nails-hold.jpg'),
    label: 'Nail trim · one paw at a time',
    alt: 'A keeper trimming a sugar glider’s nails with a black clipper while it rests in a leopard-print pouch',
  },
]

const milestones = [
  {
    year: '2019',
    title: 'One glider, one spare room',
    body: 'A pair of rescues arrived with overgrown nails and no idea how to trim them safely. The first soft file was bought that week.',
  },
  {
    year: '2021',
    title: 'The pantry starts',
    body: 'Friends kept asking what to feed. We began blending main food, rolling meatballs and freezing both in the kitchen, labelled by hand.',
  },
  {
    year: '2023',
    title: 'A room of their own',
    body: 'The studio moved out of the house: a dim grooming table, two hotel enclosures, and a door that stays closed to walk-ins.',
  },
  {
    year: 'Today',
    title: 'A small community',
    body: `${BRAND.followers} glider parents follow the stories. We still answer every WhatsApp ourselves.`,
  },
]

export default function Story() {
  const portraitRef = useParallax<HTMLImageElement>(0.04)
  const foodRef = useParallax<HTMLImageElement>(-0.06)

  return (
    <>
      <section className="story-hero">
        <div className="shell story-hero__inner">
          <Reveal as="p" className="eyebrow eyebrow--light" variant="fade">
            <span className="eyebrow__dot" />
            Our story
          </Reveal>
          <Reveal delay={60}>
            <h1>
              It began with
              <br />
              one nervous <em>glider.</em>
            </h1>
          </Reveal>
          <Reveal as="p" className="story-hero__lede" delay={140}>
            MyGliderStories is a care studio in Malaysia — not a breeder, not a chain. We keep gliders
            ourselves, and everything here exists because we needed it first.
          </Reveal>
        </div>
        <Sparkles />
        <div className="story-hero__collage">
          <div className="story-hero__img story-hero__img--a">
            <img ref={portraitRef} src={asset('/images/glider-pouch.jpg')} alt="A sugar glider peeking out of a fleece sleeping pouch hanging in its cage" />
          </div>
          <div className="story-hero__img story-hero__img--b">
            <img ref={foodRef} src={asset('/images/glider-portrait.jpg')} alt="Close-up of a sugar glider's face, dark eye mask and pink nose in focus" />
          </div>
          <span className="story-hero__caption">The studio, after hours</span>
        </div>
      </section>

      <section className="section story-intro">
        <div className="shell story-intro__grid">
          <Reveal as="p" className="story-intro__big" variant="up">
            “A sugar glider is not a pocket pet. It is a small, social, nocturnal animal that notices
            <em> everything</em> — including how you hold it.”
          </Reveal>
          <div className="story-intro__side">
            <p>
              We have kept sugar gliders for more than fourteen years, and seven of them live here.
              Everything on this site was tried on them first: the frozen food, the trims, the hotel
              nights.
            </p>
            <p>
              We started because a trim felt impossible to get right: the wrong light, the wrong grip, a
              queue of strangers. Gliders remember that. So we built a place where the appointment is the
              only thing on the schedule, and the animal sets the pace.
            </p>
            <p>
              The food came next, then the hotel — each one a thing our own gliders needed. Nothing here was
              designed to scale quickly. It was designed so one small animal could arrive, settle, and leave
              a little calmer than it came.
            </p>
            <a
              className="text-link"
              href={waLink('Hi MyGliderStories! I read your story and have a question.')}
              target="_blank"
              rel="noreferrer"
            >
              Say hello <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="section story-values">
        <div className="shell">
          <SectionHead
            eyebrow="What we hold to"
            title={
              <>
                Three rules we
                <br />
                do not <em>break.</em>
              </>
            }
          />
          <div className="story-values__grid">
            {values.map((value, index) => (
              <Reveal className="value-card" key={value.title} delay={index * 80}>
                <span className="value-card__num">0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section timeline">
        <div className="shell timeline__grid">
          <div className="timeline__intro">
            <p className="eyebrow">
              <span className="eyebrow__dot" />
              How we got here
            </p>
            <h2>
              Slow, on
              <br />
              <em>purpose.</em>
            </h2>
            <p>No franchise plan. Just a series of small problems we wanted to solve well.</p>
          </div>
          <div className="timeline__list">
            {milestones.map((milestone, index) => (
              <Reveal className="timeline__item" key={milestone.year} delay={index * 60}>
                <span className="timeline__year">{milestone.year}</span>
                <div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section story-gallery">
        <div className="shell">
          <div className="story-gallery__grid">
            <Reveal variant="scale">
              <img src={asset('/images/hero-glider-wide.jpg')} alt="A sugar glider lying along a branch, dark dorsal stripe and eye mask clear" loading="lazy" />
            </Reveal>
            <Reveal variant="scale" delay={70}>
              <img src={asset('/images/glider-hand.jpg')} alt="A sugar glider sitting on an open hand, tail curled around the palm" loading="lazy" />
            </Reveal>
            <Reveal variant="scale" delay={140}>
              <img src={asset('/images/bonding-pouch.jpg')} alt="A sugar glider curled inside a red mesh travel pouch" loading="lazy" />
            </Reveal>
          </div>
          <div className="story-gallery__foot">
            <p>Follow the small things — trims, first nights, new pouches.</p>
            <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="btn btn--outline-dark">
              {BRAND.instagramHandle} <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="section press-wall">
        <div className="shell">
          <SectionHead
            eyebrow="From the Facebook page"
            title={
              <>
                The real posts,
                <br />
                not a <em>mock-up.</em>
              </>
            }
            lede="                Reviews, the food we actually pack, and a trim in progress — the same pictures that go out on the page."
          />
          <div className="press-wall__grid">
            {press.map((item, index) => (
              <Reveal key={item.src} delay={index * 70} className="press-card">
                <img src={item.src} alt={item.alt} loading="lazy" />
                <span>{item.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta final-cta--story">
        <div className="final-cta__glow" aria-hidden="true" />
        <Sparkles tone="white" count={7} />
        <div className="shell final-cta__inner">
          <Reveal>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" />
              Come and see
            </p>
            <h2>
              We would love
              <br />
              to meet <em>them.</em>
            </h2>
            <p className="final-cta__lede">
              Book a grooming slot, a night at the hotel, or just send a message with a photo. We answer
              every one ourselves.
            </p>
            <div className="final-cta__actions">
              <Link to="/book" className="btn btn--amber">
                Book an appointment <Arrow />
              </Link>
              <a className="btn btn--ghost" href={BRAND.instagram} target="_blank" rel="noreferrer">
                See the stories
              </a>
            </div>
          </Reveal>
          <div className="final-cta__orbit" aria-hidden="true">
            <span className="final-cta__moon" />
            <span className="final-cta__ring final-cta__ring--1" />
            <span className="final-cta__ring final-cta__ring--2" />
          </div>
        </div>
      </section>
    </>
  )
}
