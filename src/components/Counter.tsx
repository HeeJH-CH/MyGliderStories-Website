import { useEffect, useRef, useState } from 'react'

/**
 * Counts a stat up once it scrolls into view, keeping any prefix ("RM ") and
 * suffix ("+") from the source string so nothing has to be formatted twice.
 */
export function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const [display, setDisplay] = useState(value)
  const played = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const parts = value.match(/^(\D*)([\d,]+)(\D*)$/)
    if (!parts) return
    const [, prefix, digits, suffix] = parts
    const target = Number(digits.replace(/,/g, ''))
    if (!Number.isFinite(target)) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(`${prefix}${target.toLocaleString('en-MY')}${suffix}`)
      return
    }

    let frame = 0
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || played.current) return
        played.current = true
        observer.disconnect()
        const start = performance.now()
        const duration = 1100

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 3)
          setDisplay(`${prefix}${Math.round(target * eased).toLocaleString('en-MY')}${suffix}`)
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    observer.observe(node)

    return () => {
      observer.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <span ref={ref} className="counter">
      {display}
    </span>
  )
}
