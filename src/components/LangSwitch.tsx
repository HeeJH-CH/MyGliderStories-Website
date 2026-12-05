import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { languageOptions, useLang } from '../lib/i18n'

export function LangSwitch({ variant = 'compact' }: { variant?: 'compact' | 'full' }) {
  const { lang, setLang, t } = useLang()
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const [thumb, setThumb] = useState({ x: 0, width: 0, ready: false })
  const activeIndex = languageOptions.findIndex((option) => option.id === lang)

  const measure = useCallback(() => {
    const active = buttons.current[activeIndex]
    if (!active) return
    setThumb({ x: active.offsetLeft, width: active.offsetWidth, ready: true })
  }, [activeIndex])

  useLayoutEffect(() => {
    measure()
  }, [measure, variant])

  useEffect(() => {
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure).catch(() => {})
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  return (
    <div
      className={`lang-switch ${variant === 'full' ? 'lang-switch--full' : ''}`}
      role="group"
      aria-label={t.langLabel}
    >
      <span
        className="lang-switch__thumb"
        aria-hidden="true"
        style={{
          width: thumb.width,
          transform: `translateX(${thumb.x}px)`,
          opacity: thumb.ready ? 1 : 0,
        }}
      />
      {languageOptions.map((option, index) => (
        <button
          key={option.id}
          ref={(element) => {
            buttons.current[index] = element
          }}
          type="button"
          lang={option.id}
          title={option.label}
          aria-pressed={lang === option.id}
          className={lang === option.id ? 'is-active' : ''}
          onClick={() => setLang(option.id)}
        >
          {variant === 'full' ? option.label : option.short}
        </button>
      ))}
    </div>
  )
}
