import { useEffect, useRef } from 'react'
import { useI18n } from '../i18n'

// Static star positions
const STARS = Array.from({ length: 80 }, (_, i) => ({
  cx: 20 + Math.abs(Math.sin(i * 2.7)) * 760,
  cy: 10 + Math.abs(Math.cos(i * 1.9)) * 420,
  r: 0.5 + (i % 3) * 0.6,
  cls: ['star-a', 'star-b', 'star-c'][i % 3],
}))

// Halfpipe geometry — viewBox 0 0 800 500
// Left wall x≈80, right wall x≈720, flat y≈390
const HALFPIPE_SURFACE = 'M 80,0 L 80,180 Q 80,390 280,390 L 520,390 Q 720,390 720,180 L 720,0'
const HALFPIPE_BODY =
  'M 0,0 L 0,180 Q 0,425 280,425 L 520,425 Q 800,425 800,180 L 800,0 ' +
  'L 720,0 L 720,180 Q 720,390 520,390 L 280,390 Q 80,390 80,180 L 80,0 Z'

// Animation keypoints [progress, x, y, rot_deg]
// The board moves RIGHT→LEFT following the halfpipe surface.
// rot > 0 → clockwise (nose-down on right wall)
// rot < 0 → counterclockwise (nose-up on left wall)
const BOARD_KF: [number, number, number, number][] = [
  [0.00, 720, -90,  0 ],
  [0.04, 720, -30,  0 ],
  [0.15, 716,  80,  8 ],
  [0.28, 706, 195, 22 ],
  [0.40, 660, 320, 38 ],
  [0.48, 545, 383, 12 ],
  [0.55, 400, 390,  0 ],
  [0.62, 255, 383,-12 ],
  [0.72, 140, 320,-38 ],
  [0.83,  94, 195,-22 ],
  [0.92,  82,  80, -8 ],
  [1.00,  80, -80,  0 ],
]

// Clip-path parameters for text reveal
const DRAW_START_X = 640   // board x where drawing begins (entering from right)
const DRAW_END_X   = 90    // board x where drawing is complete
const CLIP_MAX_W   = 740   // max clip width (safe to cover full "Adele" + "10 urte")

// Pen tip y: visual midpoint between "Adele" (baseline 250) and "10 urte" (baseline 322)
const PEN_Y = 240

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}
function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
}
function interpolateBoard(p: number) {
  for (let i = 0; i < BOARD_KF.length - 1; i++) {
    const [t0, x0, y0, r0] = BOARD_KF[i]
    const [t1, x1, y1, r1] = BOARD_KF[i + 1]
    if (p >= t0 && p <= t1) {
      const local = (p - t0) / (t1 - t0)
      return { x: lerp(x0, x1, local), y: lerp(y0, y1, local), rot: lerp(r0, r1, local) }
    }
  }
  const last = BOARD_KF[BOARD_KF.length - 1]
  return { x: last[1], y: last[2], rot: last[3] }
}

export default function HeroSection() {
  const { t } = useI18n()

  const boardRef       = useRef<SVGGElement>(null)
  const revealRectRef  = useRef<SVGRectElement>(null)
  const penRef         = useRef<SVGGElement>(null)
  const ageRef         = useRef<HTMLDivElement>(null)
  const taglineRef     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let rafId: number
    const BOARD_START_MS    = 500
    const BOARD_DURATION_MS = 3400
    const startWall = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startWall

      if (elapsed >= BOARD_START_MS) {
        const raw      = Math.min((elapsed - BOARD_START_MS) / BOARD_DURATION_MS, 1)
        const progress = easeInOut(raw)
        const { x, y, rot } = interpolateBoard(progress)

        // Move board
        if (boardRef.current) {
          boardRef.current.setAttribute('transform', `translate(${x},${y}) rotate(${rot})`)
          boardRef.current.style.opacity = elapsed - BOARD_START_MS < 100 ? '0' : '1'
        }

        // Text reveal: clip-width grows left→right as board sweeps right→left
        if (revealRectRef.current && penRef.current) {
          const drawProg = Math.max(
            0,
            Math.min(1, (DRAW_START_X - x) / (DRAW_START_X - DRAW_END_X)),
          )
          const clipW = drawProg * CLIP_MAX_W
          revealRectRef.current.setAttribute('width', String(clipW))

          const isDrawing = x < DRAW_START_X && x > DRAW_END_X
          penRef.current.setAttribute('transform', `translate(${clipW},${PEN_Y})`)
          penRef.current.setAttribute('opacity', isDrawing ? '1' : '0')
        }

        // Age badge + tagline appear near end
        if (progress > 0.82 && ageRef.current) {
          ageRef.current.style.opacity = '1'
          ageRef.current.style.transform = 'translateY(0)'
        }
        if (progress > 0.92 && taglineRef.current) {
          taglineRef.current.style.opacity = '1'
          taglineRef.current.style.transform = 'translateY(0)'
        }
      }

      if (elapsed < BOARD_START_MS + BOARD_DURATION_MS + 800) {
        rafId = requestAnimationFrame(animate)
      }
    }

    rafId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      <div className="flex-1 relative">
        <svg
          viewBox="0 0 800 500"
          className="w-full"
          preserveAspectRatio="xMidYMax meet"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#020210" />
              <stop offset="100%" stopColor="#0a1030" />
            </linearGradient>
            <filter id="neonBlue" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur"/><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <filter id="neonPink" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge><feMergeNode in="blur"/><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <filter id="neonLime" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge><feMergeNode in="blur"/><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            {/* Clip-path for text reveal */}
            <clipPath id="adeleClip">
              <rect ref={revealRectRef} x="0" y="0" width="0" height="500" />
            </clipPath>
          </defs>

          {/* Sky */}
          <rect width="800" height="500" fill="url(#skyGrad)" />

          {/* Stars */}
          {STARS.map((s, i) => (
            <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="white" className={s.cls} />
          ))}

          {/* Halfpipe body */}
          <path d={HALFPIPE_BODY} fill="#191928" />

          {/* Riding surface */}
          <path d={HALFPIPE_SURFACE} fill="none" stroke="#2a2a48" strokeWidth="10" strokeLinecap="round" />

          {/* Neon edge */}
          <path d={HALFPIPE_SURFACE} fill="none" stroke="#00d4ff" strokeWidth="2.5"
                strokeLinecap="round" opacity="0.75" filter="url(#neonBlue)" />

          {/* Coping */}
          <rect x="60"  y="-5" width="42" height="14" rx="7" fill="#2e2e50" />
          <rect x="698" y="-5" width="42" height="14" rx="7" fill="#2e2e50" />
          <rect x="60"  y="-5" width="42" height="14" rx="7" fill="none" stroke="#00d4ff" strokeWidth="1.5" opacity="0.7" filter="url(#neonBlue)" />
          <rect x="698" y="-5" width="42" height="14" rx="7" fill="none" stroke="#00d4ff" strokeWidth="1.5" opacity="0.7" filter="url(#neonBlue)" />

          {/* Graffiti */}
          <text x="128" y="95"  fontSize="14" fontFamily="'Permanent Marker',cursive" fill="#a8ff00" opacity="0.55" transform="rotate(-4,128,95)">RIPA!</text>
          <text x="618" y="85"  fontSize="14" fontFamily="'Permanent Marker',cursive" fill="#ff6b00" opacity="0.55" transform="rotate(4,618,85)">SKATE!</text>
          <text x="92"  y="150" fontSize="12" fontFamily="'Permanent Marker',cursive" fill="#7c3aed" opacity="0.45" transform="rotate(-6,92,150)">♥</text>
          <text x="670" y="140" fontSize="12" fontFamily="'Permanent Marker',cursive" fill="#00d4ff" opacity="0.45" transform="rotate(6,670,140)">★</text>

          {/* ── "Adele" — drawn by the skateboard ── */}
          {/* Pink glow layer */}
          <text clipPath="url(#adeleClip)" x="400" y="255"
                textAnchor="middle" fontSize="120" fontFamily="'Permanent Marker',cursive"
                fill="#ff006e" stroke="#ff006e" strokeWidth="1" filter="url(#neonPink)">
            Adele
          </text>
          {/* White fill */}
          <text clipPath="url(#adeleClip)" x="400" y="255"
                textAnchor="middle" fontSize="120" fontFamily="'Permanent Marker',cursive"
                fill="white" opacity="0.9">
            Adele
          </text>

          {/* ── "10 urte / 10 años" — drawn simultaneously ── */}
          {/* Lime glow layer */}
          <text clipPath="url(#adeleClip)" x="400" y="322"
                textAnchor="middle" fontSize="58" fontFamily="'Permanent Marker',cursive"
                fill="#a8ff00" stroke="#a8ff00" strokeWidth="0.5" filter="url(#neonLime)">
            {`${t.hero.age} ${t.hero.ageLabel.toLowerCase()}`}
          </text>
          {/* White fill */}
          <text clipPath="url(#adeleClip)" x="400" y="322"
                textAnchor="middle" fontSize="58" fontFamily="'Permanent Marker',cursive"
                fill="white" opacity="0.85">
            {`${t.hero.age} ${t.hero.ageLabel.toLowerCase()}`}
          </text>

          {/* ── Pen tip / spray-can nozzle ── */}
          <g ref={penRef} opacity="0">
            <circle cx="0" cy="0" r="20" fill="none" stroke="#ff006e" strokeWidth="2" filter="url(#neonPink)" />
            <circle cx="0" cy="0" r="7" fill="white" filter="url(#neonPink)" />
            <line x1="-12" y1="0" x2="12" y2="0" stroke="#ff006e" strokeWidth="1.5" opacity="0.6" />
            <line x1="0" y1="-12" x2="0" y2="12" stroke="#ff006e" strokeWidth="1.5" opacity="0.6" />
          </g>

          {/* ── Skateboard — side profile view ── */}
          {/*
            Center at (0,0) in local space.
            Wheel contact point at y=0 (touches ramp surface when board is at ramp y).
            Board faces LEFT (nose = -x direction = direction of travel across flat).
            rot > 0: nose tilts down (descending right wall)
            rot < 0: nose tilts up (ascending left wall)
          */}
          <g ref={boardRef} style={{ opacity: 0 }}>
            {/* Deck — elongated plank with kicktail curves at both ends */}
            <path
              d="M -46,-22 C -54,-30 -54,-14 -44,-14 L 44,-14 C 54,-14 54,-30 46,-22 Z"
              fill="#ff6b00"
            />
            {/* Under-deck (darker edge visible in profile) */}
            <path
              d="M -44,-14 L 44,-14 C 52,-12 52,-10 44,-9 L -44,-9 C -52,-10 -52,-12 -44,-14 Z"
              fill="#c04400"
            />
            {/* Deck graphic (star) */}
            <text x="0" y="-16" textAnchor="middle" fontSize="7" fontFamily="sans-serif"
                  fill="rgba(255,255,255,0.35)" fontWeight="bold">
              ★ ★
            </text>
            {/* Rear truck (left side — tail end) */}
            <rect x="-40" y="-9" width="16" height="5" rx="2" fill="#888" />
            {/* Front truck (right side — nose end, but board faces left so nose is -x) */}
            <rect x="24" y="-9" width="16" height="5" rx="2" fill="#888" />
            {/* Rear wheel — larger, prominent in profile */}
            <circle cx="-32" cy="-7" r="7" fill="#0d0d0d" stroke="#2a2a2a" strokeWidth="1.5" />
            <circle cx="-32" cy="-7" r="2.5" fill="#1a1a1a" />
            {/* Front wheel */}
            <circle cx="32" cy="-7" r="7" fill="#0d0d0d" stroke="#2a2a2a" strokeWidth="1.5" />
            <circle cx="32" cy="-7" r="2.5" fill="#1a1a1a" />
          </g>
        </svg>
      </div>

      {/* Age badge + tagline */}
      <div className="text-center py-10 px-4">
        <div
          ref={ageRef}
          className="inline-flex items-baseline gap-2 mb-4 transition-all duration-700"
          style={{ opacity: 0, transform: 'translateY(20px)' }}
        >
          <span className="font-marker text-8xl md:text-9xl text-neon-lime glow-lime leading-none">
            {t.hero.age}
          </span>
          <span className="font-marker text-4xl md:text-5xl text-neon-lime/80 leading-none">
            {t.hero.ageLabel}
          </span>
        </div>

        <div
          ref={taglineRef}
          className="transition-all duration-700"
          style={{ opacity: 0, transform: 'translateY(20px)' }}
        >
          <p className="font-body text-xl md:text-2xl text-white/80 font-600">
            {t.hero.tagline}
          </p>
        </div>
      </div>
    </section>
  )
}
