import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { Fireworks } from 'fireworks-js'
import { useI18n } from '../i18n'

type Phase = 'idle' | 'fw' | 'confetti' | 'leaving'

const COLORS = ['#ff006e', '#00d4ff', '#a8ff00', '#ff6b00', '#7c3aed', '#ffffff', '#ffff00']

// Burst origins for confetti-fireworks phase
const BURST_POSITIONS = [
  { x: 0.5,  y: 0.4  },  // center
  { x: 0.2,  y: 0.35 },  // left
  { x: 0.8,  y: 0.35 },  // right
  { x: 0.1,  y: 0.55 },  // far left
  { x: 0.9,  y: 0.55 },  // far right
  { x: 0.35, y: 0.2  },  // upper left
  { x: 0.65, y: 0.2  },  // upper right
]

const STARS = Array.from({ length: 60 }, (_, i) => ({
  x: Math.abs(Math.sin(i * 137.5) * 100),
  y: Math.abs(Math.cos(i * 97.3)  * 100),
  size: 0.6 + (i % 3) * 0.8,
  cls: ['star-a', 'star-b', 'star-c'][i % 3],
}))

interface Props { onEnter: () => void }

export default function IntroScreen({ onEnter }: Props) {
  const { t } = useI18n()
  const [phase, setPhase] = useState<Phase>('idle')
  const fwContainerRef = useRef<HTMLDivElement>(null)
  const fwInstanceRef  = useRef<Fireworks | null>(null)

  // ── Fireworks phase ──────────────────────────────────────────────────────
  useEffect(() => {
    if (phase !== 'fw' || !fwContainerRef.current) return

    const fw = new Fireworks(fwContainerRef.current, {
      hue:         { min: 0, max: 360 },
      delay:       { min: 10, max: 25 },
      rocketsPoint: { min: 10, max: 90 },
      traceSpeed:  5,
      acceleration: 1.06,
      friction:    0.97,
      gravity:     1.6,
      particles:   180,
      explosion:   10,
      intensity:   35,
      flickering:  65,
      lineStyle:   'round',
      lineWidth: {
        explosion: { min: 1, max: 4 },
        trace:     { min: 1, max: 2 },
      },
      autoresize: true,
    })

    fwInstanceRef.current = fw
    fw.start()

    const t = setTimeout(() => {
      fw.stop()
      fwInstanceRef.current = null
      setPhase('confetti')
    }, 3500)

    return () => { clearTimeout(t); fw.stop() }
  }, [phase])

  // ── Confetti-fireworks phase: staggered bursts expanding in 360° ─────────
  useEffect(() => {
    if (phase !== 'confetti') return

    const timers: ReturnType<typeof setTimeout>[] = []

    BURST_POSITIONS.forEach((origin, i) => {
      const handle = setTimeout(() => {
        confetti({
          particleCount:  90,
          spread:         360,
          startVelocity: 30 + Math.random() * 22,
          gravity:        0.65,
          decay:          0.92,
          ticks:          300,
          origin,
          colors:         COLORS,
          scalar:         1.2,
          zIndex:         9999,
        })
      }, i * 290)
      timers.push(handle)
    })

    // Transition after last burst + particle fade
    const endHandle = setTimeout(
      () => setPhase('leaving'),
      BURST_POSITIONS.length * 290 + 1400,
    )
    timers.push(endHandle)

    return () => timers.forEach(clearTimeout)
  }, [phase])

  // ── Leaving phase ────────────────────────────────────────────────────────
  useEffect(() => {
    if (phase !== 'leaving') return
    const handle = setTimeout(onEnter, 800)
    return () => clearTimeout(handle)
  }, [phase, onEnter])

  const handleClick = () => {
    if (phase !== 'idle') return
    setPhase('fw')
  }

  return (
    <div
      className={`fixed inset-0 flex flex-col items-center justify-center bg-dark-bg overflow-hidden
                  transition-all duration-700 ${phase === 'leaving' ? 'opacity-0 scale-110' : 'opacity-100 scale-100'}`}
    >
      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {STARS.map((s, i) => (
          <div
            key={i}
            className={`absolute rounded-full bg-white ${s.cls}`}
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.size}px`, height: `${s.size}px` }}
          />
        ))}
      </div>

      {/* Decorative rings */}
      <div className="absolute w-[600px] h-[600px] rounded-full border border-neon-blue/10 animate-[spin_30s_linear_infinite]" />
      <div className="absolute w-[400px] h-[400px] rounded-full border border-neon-pink/10 animate-[spin_20s_linear_infinite_reverse]" />
      <div className="absolute w-[200px] h-[200px] rounded-full border border-neon-lime/10 animate-[spin_12s_linear_infinite]" />

      {/* Floating props */}
      <div className="absolute top-12 left-12 text-5xl animate-float opacity-40" style={{ animationDelay: '0s' }}>🛹</div>
      <div className="absolute top-20 right-16 text-4xl animate-float opacity-40" style={{ animationDelay: '1s' }}>⭐</div>
      <div className="absolute bottom-24 left-20 text-4xl animate-float opacity-40" style={{ animationDelay: '0.5s' }}>⚡</div>
      <div className="absolute bottom-16 right-12 text-5xl animate-float opacity-40" style={{ animationDelay: '1.5s' }}>🛹</div>

      {/* Button — hidden once clicked */}
      <div
        className={`relative z-10 text-center px-6 transition-all duration-400 ${
          phase === 'idle' ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
        }`}
      >
        <div className="mb-8 text-8xl animate-bounce">🛹</div>

        <button
          onClick={handleClick}
          className="relative px-8 py-5 rounded-2xl font-marker text-xl md:text-2xl text-white
                     bg-neon-orange border-2 border-neon-orange cursor-pointer select-none
                     animate-pulse-glow hover:scale-105 active:scale-95 transition-transform duration-150"
        >
          <span className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            {t.intro.buttonText}
          </span>
        </button>

        <p className="mt-6 text-white/40 font-body text-sm tracking-widest uppercase">
          {t.intro.subtitle}
        </p>
      </div>

      {/* Fireworks canvas — visible only during 'fw' phase */}
      <div
        ref={fwContainerRef}
        className={`absolute inset-0 z-20 pointer-events-none transition-opacity duration-500 ${
          phase === 'fw' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
