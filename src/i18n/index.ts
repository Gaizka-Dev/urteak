import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  createElement,
} from 'react'
import eu, { type Translations } from './eu'
import es from './es'

export type Lang = 'eu' | 'es'

const translations: Record<Lang, Translations> = { eu, es }

interface I18nContextType {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Translations
}

export const I18nContext = createContext<I18nContextType>({
  lang: 'eu',
  setLang: () => {},
  t: eu,
})

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('eu')
  return createElement(
    I18nContext.Provider,
    { value: { lang, setLang, t: translations[lang] } },
    children,
  )
}

export const useI18n = () => useContext(I18nContext)
