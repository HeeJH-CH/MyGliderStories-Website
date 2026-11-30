import type { ReactNode } from 'react'

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`.trim()} viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none">
      <path d="M5 12h13M12.5 5.5 19 12l-6.5 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  action,
  align = 'left',
}: {
  eyebrow: string
  title: ReactNode
  lede?: string
  action?: ReactNode
  align?: 'left' | 'center'
}) {
  return (
    <div className={`section-head section-head--${align}`}>
      <div className="section-head__main">
        <p className="eyebrow">
          <span className="eyebrow__dot" />
          {eyebrow}
        </p>
        <h2 className="section-head__title">{title}</h2>
        {lede && <p className="section-head__lede">{lede}</p>}
      </div>
      {action && <div className="section-head__action">{action}</div>}
    </div>
  )
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((item, index) => (
        <details className="faq__item" key={item.q} open={index === 0}>
          <summary>
            <span>{item.q}</span>
            <span className="faq__icon" aria-hidden="true">
              <i />
              <i />
            </span>
          </summary>
          <div className="faq__body">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  )
}

export function Price({ children }: { children: ReactNode }) {
  return <span className="price">{children}</span>
}
