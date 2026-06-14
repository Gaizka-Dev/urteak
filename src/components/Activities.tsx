import { useI18n } from '../i18n'

const CARD_COLORS = [
  { border: '#ff006e', shadow: 'rgba(255,0,110,0.3)' },
  { border: '#00d4ff', shadow: 'rgba(0,212,255,0.3)' },
  { border: '#ff6b00', shadow: 'rgba(255,107,0,0.3)' },
  { border: '#a8ff00', shadow: 'rgba(168,255,0,0.3)' },
  { border: '#7c3aed', shadow: 'rgba(124,58,237,0.3)' },
]

export default function Activities() {
  const { t } = useI18n()

  return (
    <section className="py-20 px-4 max-w-4xl mx-auto">
      <h2 className="font-marker text-4xl md:text-5xl text-neon-pink glow-pink mb-12 text-center">
        {t.activities.title}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {t.activities.items.map((item, i) => {
          const color = CARD_COLORS[i % CARD_COLORS.length]
          return (
            <div
              key={i}
              className="activity-card rounded-2xl p-6 flex flex-col items-start gap-3"
              style={
                {
                  '--hover-border': color.border,
                  '--hover-shadow': color.shadow,
                } as React.CSSProperties
              }
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.borderColor = color.border
                el.style.boxShadow = `0 8px 30px ${color.shadow}`
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.borderColor = ''
                el.style.boxShadow = ''
              }}
            >
              <span
                className="text-5xl"
                style={{ filter: `drop-shadow(0 0 8px ${color.border})` }}
              >
                {item.icon}
              </span>
              <div>
                <h3
                  className="font-body font-800 text-lg text-white mb-1"
                  style={{ textShadow: `0 0 8px ${color.border}66` }}
                >
                  {item.title}
                </h3>
                <p className="font-body text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
              {/* Color accent bar */}
              <div
                className="w-12 h-1 rounded-full mt-auto"
                style={{ background: color.border, boxShadow: `0 0 8px ${color.border}` }}
              />
            </div>
          )
        })}
      </div>
    </section>
  )
}
