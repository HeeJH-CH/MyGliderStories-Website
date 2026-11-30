type SparklesProps = {
  className?: string
  tone?: 'rose' | 'white'
  count?: number
}

/**
 * Little drifting stars, borrowed from the studio's posters.
 * Purely decorative; animation is disabled for reduced-motion users.
 */
export function Sparkles({ className = '', tone = 'rose', count = 7 }: SparklesProps) {
  return (
    <div className={`sparkles sparkles--${tone} ${className}`.trim()} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className={`sparkles__star sparkles__star--${index + 1}`} />
      ))}
    </div>
  )
}
