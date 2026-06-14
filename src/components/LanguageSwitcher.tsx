import { useI18n, type Lang } from '../i18n'

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()

  return (
    <div className="fixed top-4 right-4 z-50 flex gap-1 bg-dark-card/80 backdrop-blur-sm rounded-full px-1 py-1 border border-dark-border">
      {(['eu', 'es'] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-3 py-1 rounded-full text-sm font-body font-700 transition-all duration-200 ${
            lang === l
              ? 'bg-neon-pink text-white shadow-[0_0_12px_rgba(255,0,110,0.6)]'
              : 'text-white/50 hover:text-white hover:bg-white/10'
          }`}
        >
          {t.lang[l]}
        </button>
      ))}
    </div>
  )
}
