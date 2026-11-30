import { Link } from 'react-router-dom'

type LogoProps = {
  onClick?: () => void
  className?: string
}

/**
 * Brand lockup: "mygliderstories" in the studio's rose script,
 * followed by a hand-drawn gliding sugar glider — four paws out,
 * membrane spread, tail trailing. Inline SVG + type, sharp at any size.
 */
export function Logo({ onClick, className = '' }: LogoProps) {
  return (
    <Link to="/" className={`logo ${className}`.trim()} onClick={onClick} aria-label="MyGliderStories home">
      <span className="logo__script">mygliderstories</span>
      <svg className="logo__glider" viewBox="0 0 84 88" role="img" aria-hidden="true">
        {/* long tail, curling around the back */}
        <path className="glider__tail" d="M56 64c10 3 16-2 16-9 0-5-4-8-8-6-2 1-3 3-1 4.6" />
        <path className="glider__tail-inner" d="M56 64c10 3 16-2 16-9 0-5-4-8-8-6-2 1-3 3-1 4.6" />

        {/* seated body */}
        <path
          className="glider__body"
          d="M42 32c-11.5 0-19 10.5-19 23 0 10.5 8.2 17 19 17s19-6.5 19-17c0-12.5-7.5-23-19-23Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* hind feet */}
        <ellipse className="glider__paw" cx="29" cy="72.4" rx="7.2" ry="4.2" stroke="currentColor" strokeWidth="2.2" />
        <ellipse className="glider__paw" cx="55" cy="72.4" rx="7.2" ry="4.2" stroke="currentColor" strokeWidth="2.2" />
        <path d="M24.8 74.6 23.6 76.4M29 75.2v2M33.2 74.6l1.2 1.8M50.8 74.6 49.6 76.4M55 75.2v2M59.2 74.6l1.2 1.8" className="glider__toe" />

        {/* front paws, held at the chest */}
        <g className="glider__limbs">
          <path d="M31.8 46.2c1.3 3.5 2.6 6.4 3.9 8.4" />
          <path d="M52.2 46.2c-1.3 3.5-2.6 6.4-3.9 8.4" />
        </g>
        <g className="glider__limbs-inner">
          <path d="M31.8 46.2c1.3 3.5 2.6 6.4 3.9 8.4" />
          <path d="M52.2 46.2c-1.3 3.5-2.6 6.4-3.9 8.4" />
        </g>
        <circle className="glider__paw" cx="36" cy="55.4" r="3.2" stroke="currentColor" strokeWidth="2.2" />
        <circle className="glider__paw" cx="48" cy="55.4" r="3.2" stroke="currentColor" strokeWidth="2.2" />
        <path d="M34.6 57.6 33.8 59.2M37.2 57.6l.8 1.6M46.8 57.6l-.8 1.6M49.4 57.6l.8 1.6" className="glider__toe" />

        {/* big round ears behind the head */}
        <ellipse className="glider__body" cx="28.6" cy="12" rx="7.2" ry="9" transform="rotate(-28 28.6 12)" stroke="currentColor" strokeWidth="2.2" />
        <ellipse className="glider__body" cx="55.4" cy="12" rx="7" ry="8.8" transform="rotate(28 55.4 12)" stroke="currentColor" strokeWidth="2.2" />
        <ellipse className="glider__ear-inner" cx="29.4" cy="12.6" rx="3.6" ry="5.2" transform="rotate(-28 29.4 12.6)" />
        <ellipse className="glider__ear-inner" cx="54.6" cy="12.6" rx="3.5" ry="5" transform="rotate(28 54.6 12.6)" />
        <circle className="glider__body" cx="42" cy="23.5" r="14.8" stroke="currentColor" strokeWidth="2.2" />

        {/* dark dorsal stripe, a sugar glider signature */}
        <path className="glider__stripe" d="M42 8.6c-2 3.5-2.3 7.6-1.1 11.2.3 1 1.9 1 2.2 0 1.2-3.6.9-7.7-1.1-11.2Z" />

        {/* face */}
        <circle className="glider__eye" cx="35.4" cy="23.2" r="3.5" />
        <circle className="glider__eye" cx="48.6" cy="23.2" r="3.5" />
        <circle cx="34.2" cy="21.8" r="1.2" fill="#fff" />
        <circle cx="47.4" cy="21.8" r="1.2" fill="#fff" />
        <ellipse className="glider__cheek" cx="29.8" cy="28.6" rx="2.8" ry="1.8" />
        <ellipse className="glider__cheek" cx="54.2" cy="28.6" rx="2.8" ry="1.8" />
        <path className="glider__nose" d="M40.2 27.9h3.6l-1.8 2.3Z" />
        <path d="M39.6 32.8c1.4 1.6 3.4 1.6 4.8 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </Link>
  )
}
