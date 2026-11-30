import { useRef, type CSSProperties, type ReactNode } from 'react'

type TiltCardProps = {
  children: ReactNode
  className?: string
  intensity?: number
  style?: CSSProperties
}

export function TiltCard({ children, className = '', intensity = 7, style }: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null)

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = node.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    node.style.setProperty('--tilt-x', `${(-y * intensity).toFixed(2)}deg`)
    node.style.setProperty('--tilt-y', `${(x * intensity).toFixed(2)}deg`)
    node.style.setProperty('--glow-x', `${((x + 0.5) * 100).toFixed(1)}%`)
    node.style.setProperty('--glow-y', `${((y + 0.5) * 100).toFixed(1)}%`)
  }

  const reset = () => {
    const node = ref.current
    if (!node) return
    node.style.setProperty('--tilt-x', '0deg')
    node.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <div
      ref={ref}
      className={`tilt ${className}`.trim()}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </div>
  )
}
