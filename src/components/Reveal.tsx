import { useEffect, useState, type ElementType, type ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
  variant?: 'up' | 'fade' | 'left' | 'right' | 'scale' | 'zoom' | 'blur' | 'mask'
  threshold?: number
}

/**
 * Scroll entrance. Each variant is a different direction of travel so a page
 * reads as a composition rather than a list: content rises, media settles,
 * headings unmask. Everything collapses to a static layout for reduced motion
 * and for content already in the first viewport.
 */
export function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  delay = 0,
  variant = 'up',
  threshold = 0.14,
}: RevealProps) {
  const [visible, setVisible] = useState(false)
  const [node, setNode] = useState<HTMLElement | null>(null)

  useEffect(() => {
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }
    /* Above-the-fold content must not depend on the observer's first callback
       (background tabs and print views can delay it indefinitely). */
    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin: '0px 0px -7% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [node, threshold])

  return (
    <Tag
      ref={setNode}
      className={`reveal reveal--${variant} ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
