import { useRef, type ReactNode } from 'react'

type MagneticProps = {
  children: ReactNode
  className?: string
  strength?: number
}

/**
 * Pulls its child a few pixels toward the pointer. The movement is capped and
 * released on leave, so it reads as weight rather than a gimmick. Disabled for
 * reduced-motion users and touch devices (no hover to respond to).
 */
export function Magnetic({ children, className = '', strength = 10 }: MagneticProps) {
  const ref = useRef<HTMLSpanElement | null>(null)

  const handleMove = (event: React.MouseEvent<HTMLSpanElement>) => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: none)').matches) return
    const rect = node.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    node.style.transform = `translate3d(${(x * strength).toFixed(1)}px, ${(y * strength).toFixed(1)}px, 0)`
  }

  const reset = () => {
    const node = ref.current
    if (node) node.style.transform = ''
  }

  return (
    <span
      ref={ref}
      className={`magnetic ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </span>
  )
}
