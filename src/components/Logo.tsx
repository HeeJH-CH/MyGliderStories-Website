import { Link } from 'react-router-dom'
import { asset } from '../lib/asset'

type LogoProps = {
  onClick?: () => void
  className?: string
}

/**
 * The studio's own lockup — script wordmark with the glider mascot — used as a
 * single image so the lettering and drawing keep their exact proportions.
 */
export function Logo({ onClick, className = '' }: LogoProps) {
  return (
    <Link
      to="/"
      className={`logo ${className}`.trim()}
      onClick={onClick}
      aria-label="MyGliderStories home"
    >
      <img src={asset('/logo.png')} alt="" width={1005} height={187} />
    </Link>
  )
}
