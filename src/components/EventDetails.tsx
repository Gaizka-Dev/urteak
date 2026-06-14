import React, { useEffect, useState } from 'react'
import { useI18n } from '../i18n'

const TARGET = new Date('2026-06-22T16:30:00')

interface TimeLeft {
  days: number; hours: number; minutes: number; seconds: number; past: boolean
}

function getTimeLeft(): TimeLeft {
  const diff = TARGET.getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, past: true }
  return {
    past: false,
    days:    Math.floor(diff / 86_400_000),
    hours:   Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000)  / 60_000),
    seconds: Math.floor((diff % 60_000)     / 1_000),
  }
}

function pad(n: number) { return String(n).padStart(2, '0') }

// ── Static space background data ────────────────────────────────────────────
const STARS = Array.from({ length: 130 }, (_, i) => ({
  x: Math.abs(Math.sin(i * 137.5 + 50) * 100),
  y: Math.abs(Math.cos(i * 97.3  + 30) * 100),
  size: 0.5 + (i % 4) * 0.5,
  cls: ['star-a', 'star-b', 'star-c'][i % 3] as string,
}))

// Milky Way — dense diagonal band of tiny stars
const MILKY_WAY = Array.from({ length: 100 }, (_, i) => ({
  x: 2 + (i * 0.95) % 96,
  y: 28 + (i * 0.35) % 25 + Math.sin(i * 0.7) * 7,
  size: 0.3 + (i % 5) * 0.25,
  opacity: 0.1 + (i % 6) * 0.07,
}))

// Few, rare stars – each appears once every 18-35 s with different angles / paths
const SHOOTING_STARS_CFG = [
  { top: '7%',  left: '3%',   width: 260, duration: '22s', delay: '1.5s',  angle: -24, dx: '58vw', dy: '20vh' },
  { top: '30%', left: '-2%',  width: 220, duration: '35s', delay: '13s',   angle: -34, dx: '52vw', dy: '30vh' },
  { top: '14%', left: '48%',  width: 190, duration: '28s', delay: '6s',    angle: -20, dx: '42vw', dy: '16vh' },
]

// ── Sub-components ───────────────────────────────────────────────────────────
interface DigitBoxProps { value: number; label: string; color: string }

function DigitBox({ value, label, color }: DigitBoxProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="digit-box rounded-2xl px-5 py-4 min-w-[90px] md:min-w-[120px] text-center"
        style={{ boxShadow: `0 0 30px ${color}40, 0 0 60px ${color}20` }}
      >
        <span
          className="font-marker text-6xl md:text-8xl tabular-nums leading-none block"
          style={{ color, textShadow: `0 0 15px ${color}, 0 0 35px ${color}` }}
        >
          {pad(value)}
        </span>
      </div>
      <span className="text-white/40 text-xs font-body uppercase tracking-[0.22em]">{label}</span>
    </div>
  )
}

function Colon() {
  return (
    <span className="font-marker text-5xl md:text-7xl text-white/20 select-none mb-7">:</span>
  )
}

export default function EventDetails() {
  const { t } = useI18n()
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">

      {/* ── Space background ── */}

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

      {/* Milky Way diagonal band */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {MILKY_WAY.map((s, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${s.x}%`, top: `${s.y}%`,
              width: `${s.size}px`, height: `${s.size}px`,
              opacity: s.opacity,
            }}
          />
        ))}
      </div>

      {/* Shooting stars */}
      {SHOOTING_STARS_CFG.map((s, i) => (
        <div
          key={i}
          className="shooting-star"
          style={{
            top: s.top, left: s.left, width: s.width,
            animationDuration: s.duration, animationDelay: s.delay,
            ['--sa' as string]: `${s.angle}deg`,
            ['--sx' as string]: s.dx,
            ['--sy' as string]: s.dy,
          } as React.CSSProperties}
        >
          <div className="shooting-star-nucleus" />
        </div>
      ))}

      {/* Planet 1: Saturn-like — large, purple, with ring — top right */}
      <div className="absolute pointer-events-none" style={{ top: '4%', right: '4%' }}>
        <div
          className="relative animate-float"
          style={{ width: 90, height: 90, animationDelay: '0.5s' }}
        >
          {/* Ring behind planet */}
          <div style={{
            position: 'absolute', width: '175%', height: '175%',
            top: '-37.5%', left: '-37.5%',
            border: '3px solid rgba(167,139,250,0.35)', borderRadius: '50%',
            transform: 'scaleY(0.28) rotate(18deg)',
          }} />
          {/* Planet body */}
          <div className="absolute inset-0 rounded-full" style={{
            background: 'radial-gradient(circle at 33% 28%, #c4b5fd 0%, #7c3aed 55%, #3b0764 100%)',
            boxShadow: '0 0 35px rgba(124,58,237,0.55)',
          }} />
          {/* Ring in front — lower half only, for 3-D illusion */}
          <div style={{
            position: 'absolute', width: '175%', height: '175%',
            top: '-37.5%', left: '-37.5%',
            border: '3px solid rgba(196,181,253,0.55)', borderRadius: '50%',
            transform: 'scaleY(0.28) rotate(18deg)',
            clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
          }} />
        </div>
      </div>

      {/* Planet 2: teal — top left */}
      <div
        className="absolute rounded-full animate-float pointer-events-none"
        style={{
          top: '10%', left: '6%', width: 52, height: 52,
          background: 'radial-gradient(circle at 35% 28%, #5eead4, #0f766e)',
          boxShadow: '0 0 22px rgba(20,184,166,0.5)',
          animationDelay: '1.3s',
        }}
      />

      {/* Planet 3: rose — right middle */}
      <div
        className="absolute rounded-full animate-float pointer-events-none"
        style={{
          top: '58%', right: '7%', width: 30, height: 30,
          background: 'radial-gradient(circle at 38% 28%, #fda4af, #9f1239)',
          boxShadow: '0 0 14px rgba(244,63,94,0.45)',
          animationDelay: '2.1s',
        }}
      />

      {/* Moon — upper middle-left */}
      <div
        className="absolute rounded-full animate-float pointer-events-none"
        style={{
          top: '22%', left: '22%', width: 18, height: 18,
          background: 'radial-gradient(circle at 38% 30%, #e2e8f0, #94a3b8)',
          boxShadow: '0 0 8px rgba(148,163,184,0.4)',
          animationDelay: '0.8s',
        }}
      />

      {/* ── Countdown — big and centered ── */}
      <div className="flex-1 flex flex-col items-center justify-center relative z-10 py-16">
        <p className="font-body text-white/35 text-xs uppercase tracking-[0.3em] mb-10">
          {t.event.countdownTitle}
        </p>

        {time.past ? (
          <p className="font-marker text-5xl text-neon-lime glow-lime">{t.event.past}</p>
        ) : (
          <div className="flex flex-wrap items-end justify-center gap-2 md:gap-4">
            <DigitBox value={time.days}    label={t.event.days}    color="#00d4ff" />
            <Colon />
            <DigitBox value={time.hours}   label={t.event.hours}   color="#ff006e" />
            <Colon />
            <DigitBox value={time.minutes} label={t.event.minutes} color="#a8ff00" />
            <Colon />
            <DigitBox value={time.seconds} label={t.event.seconds} color="#ff6b00" />
          </div>
        )}
      </div>

      {/* ── Date footer — youthful style ── */}
      <div className="relative z-10 pb-14 text-center px-6">
        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mb-5">
          <div className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-transparent to-neon-blue/50" />
          <span className="text-white/20 text-xs tracking-widest">✦</span>
          <div className="h-px flex-1 max-w-[60px] bg-gradient-to-l from-transparent to-neon-blue/50" />
        </div>

        {/* Date */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
          <span className="text-2xl">📅</span>
          <span className="font-marker text-2xl md:text-3xl text-neon-blue tracking-wide">
            {t.event.date}
          </span>
          <span className="text-2xl">📅</span>
        </div>

        {/* Time */}
        <div className="flex items-center justify-center gap-3">
          <span className="text-xl">⏰</span>
          <span className="font-marker text-xl md:text-2xl text-neon-orange">
            {t.event.time}
          </span>
          <span className="text-xl">🛹</span>
        </div>
      </div>

    </section>
  )
}
