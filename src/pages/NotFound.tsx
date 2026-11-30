import { Link } from 'react-router-dom'
import { Sparkles } from '../components/Sparkles'
import { Arrow } from '../components/ui'

export default function NotFound() {
  return (
    <section className="not-found">
      <Sparkles count={6} />
      <div className="shell">
        <p className="eyebrow">
          <span className="eyebrow__dot" />
          404 · Off the branch
        </p>
        <h1>
          This page
          <br />
          glided <em>away.</em>
        </h1>
        <p>The page you were looking for is not here — but the studio is.</p>
        <div className="not-found__links">
          <Link to="/services">Care &amp; rates</Link>
          <Link to="/boarding">Hotel &amp; boarding</Link>
          <Link to="/pantry">Pantry</Link>
          <Link to="/story">Our story</Link>
          <Link to="/book">Book a visit</Link>
        </div>
        <Link to="/" className="btn btn--amber">
          Back to the studio <Arrow />
        </Link>
      </div>
    </section>
  )
}
