type MarqueeProps = {
  items: string[]
  className?: string
}

/**
 * Endless editorial ticker. The track holds two identical groups and slides
 * by exactly half its width, so the loop is seamless. Decorative by nature,
 * hence aria-hidden — the same facts appear in the sections around it.
 */
export function Marquee({ items, className = '' }: MarqueeProps) {
  return (
    <div className={`marquee ${className}`.trim()} aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy}>
            {items.map((item) => (
              <span className="marquee__item" key={`${copy}-${item}`}>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
