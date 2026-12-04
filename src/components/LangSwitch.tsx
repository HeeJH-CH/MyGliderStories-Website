import { languageOptions, useLang } from '../lib/i18n'

export function LangSwitch({ variant = 'compact' }: { variant?: 'compact' | 'full' }) {
  const { lang, setLang, t } = useLang()

  return (
    <div
      className={`lang-switch ${variant === 'full' ? 'lang-switch--full' : ''}`}
      role="group"
      aria-label={t.langLabel}
    >
      {languageOptions.map((option) => (
        <button
          key={option.id}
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
