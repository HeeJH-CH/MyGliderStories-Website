import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ui, type Ui } from '../i18n/ui'

export type Lang = 'en' | 'ms' | 'zh'

/** A phrase that exists in every language the site speaks. */
export type Localized = Record<Lang, string>

export const tx = (en: string, ms: string, zh: string): Localized => ({ en, ms, zh })

/** Read a localized phrase (or a plain string) in one language. */
export const tr = (value: Localized | string | undefined, lang: Lang) =>
  typeof value === 'string' ? value : value ? value[lang] : ''

const STORAGE_KEY = 'mgs-lang'

export const languageOptions: { id: Lang; short: string; label: string }[] = [
  { id: 'en', short: 'EN', label: 'English' },
  { id: 'ms', short: 'BM', label: 'Bahasa Melayu' },
  { id: 'zh', short: '中文', label: '中文' },
]

const isLang = (value: string | null): value is Lang =>
  value === 'en' || value === 'ms' || value === 'zh'

const storedLang = (): Lang => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    /* storage blocked — fall back to English */
  }
  return 'en'
}

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Ui
  say: (value: Localized | string | undefined) => string
}

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(storedLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage blocked — the switch still works for this visit */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang
    document.documentElement.dataset.lang = lang
  }, [lang])

  const value = useMemo<LangContextValue>(
    () => ({ lang, setLang, t: ui[lang], say: (text) => tr(text, lang) }),
    [lang, setLang],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const context = useContext(LangContext)
  if (!context) throw new Error('useLang must be used inside <LangProvider>')
  return context
}
