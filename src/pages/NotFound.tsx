import { Link } from 'react-router-dom'
import { Sparkles } from '../components/Sparkles'
import { Arrow } from '../components/ui'
import { useLang } from '../lib/i18n'

export default function NotFound() {
  const { t } = useLang()

  return (
    <section className="not-found">
      <Sparkles count={6} />
      <div className="shell">
        <p className="eyebrow">
          <span className="eyebrow__dot" />
          {t.notFound.eyebrow}
        </p>
        <h1>
          {t.notFound.line1}
          <br />
          {t.notFound.line2} <em>{t.notFound.line3}</em>
        </h1>
        <p>{t.notFound.body}</p>
        <div className="not-found__links">
          <Link to="/services">{t.nav.care}</Link>
          <Link to="/boarding">{t.nav.hotel}</Link>
          <Link to="/pantry">{t.nav.pantry}</Link>
          <Link to="/story">{t.nav.story}</Link>
          <Link to="/book">{t.nav.book}</Link>
        </div>
        <Link to="/" className="btn btn--amber">
          {t.notFound.back} <Arrow />
        </Link>
      </div>
    </section>
  )
}
