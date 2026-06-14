import { useI18n } from '../i18n'

// ── SVG layout constants ─────────────────────────────────────────────────────
const VW   = 1500   // viewBox width
const VH   = 210    // viewBox height (no flames, shorter)
const TX   = 750    // text centre-x
const TY   = 155    // text baseline-y
const FS   = 70     // font-size
const FONT = '"Titan One", "Bangers", cursive'

// ── Paint drips ──────────────────────────────────────────────────────────────
const DRIPS = [
  { cx:  62, h: 40, tw: 5, bw:  9, c: 'white'   },
  { cx: 172, h: 58, tw: 7, bw: 12, c: '#1a3a5c' },
  { cx: 295, h: 28, tw: 4, bw:  8, c: 'white'   },
  { cx: 430, h: 52, tw: 8, bw: 13, c: '#f0b800' },
  { cx: 570, h: 44, tw: 5, bw:  9, c: 'white'   },
  { cx: 700, h: 66, tw: 7, bw: 12, c: '#1a3a5c' },
  { cx: 848, h: 34, tw: 6, bw: 10, c: 'white'   },
  { cx: 985, h: 56, tw: 7, bw: 12, c: '#1a3a5c' },
  { cx:1118, h: 42, tw: 5, bw:  9, c: '#f0b800' },
  { cx:1248, h: 30, tw: 4, bw:  8, c: 'white'   },
  { cx:1390, h: 38, tw: 5, bw:  9, c: 'white'   },
]

// Organic drip: narrow at the top (tw), bulges (bw), pointed tip at bottom
function dripPath(cx: number, sy: number, h: number, tw: number, bw: number): string {
  const hw = bw / 2
  const ht = tw / 2
  return [
    `M ${cx - ht} ${sy}`,
    `C ${cx - hw} ${sy + h * 0.33}  ${cx - hw * 0.85} ${sy + h * 0.65}  ${cx} ${sy + h}`,
    `C ${cx + hw * 0.85} ${sy + h * 0.65}  ${cx + hw} ${sy + h * 0.33}  ${cx + ht} ${sy}`,
    'Z',
  ].join(' ')
}

// Shared SVG text attributes (same across ALL layers so the clipPath aligns)
const TP = {
  x:          TX,
  y:          TY,
  fontFamily: FONT,
  fontSize:   FS,
  textAnchor: 'middle' as const,
  letterSpacing: 3,
}

export default function Footer() {
  const { t } = useI18n()
  const msg   = t.footer.message

  return (
    <footer className="relative py-14 px-4 text-center overflow-hidden">

      {/* Floating skates */}
      <div className="flex items-center justify-center gap-4 mb-6 text-3xl select-none">
        <span className="animate-float opacity-50" style={{ animationDelay: '0s'   }}>🛹</span>
        <span className="animate-float opacity-30" style={{ animationDelay: '0.7s' }}>⭐</span>
        <span className="animate-float opacity-50" style={{ animationDelay: '1.4s' }}>🛹</span>
      </div>

      {/* ── Hidden SVG defs (filters live here so they're available document-wide) ── */}
      <svg aria-hidden style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
        <defs>
          {/* Spray-paint edge roughness via fractal displacement */}
          <filter id="ft-spray" x="-5%" y="-10%" width="110%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.05 0.04"
              numOctaves="4"
              seed="23"
              result="n"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="n"
              scale="4.5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

        </defs>
      </svg>

      {/* ── Graffiti SVG ── */}
      <div className="flex justify-center">
        <svg
          viewBox={`0 0 ${VW} ${VH}`}
          width="100%"
          style={{
            maxWidth: 1100,
            display: 'block',
            overflow: 'visible',
            transform: 'skewX(-4deg) rotate(-1deg)',
          }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Blue gradient fill: light sky at top → deeper blue at bottom */}
            <linearGradient id="g-blue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#c2e8f8" />
              <stop offset="28%"  stopColor="#72c2e8" />
              <stop offset="68%"  stopColor="#3a8fc9" />
              <stop offset="100%" stopColor="#1c5a8c" />
            </linearGradient>

            {/* Glossy highlight: white fading downward */}
            <linearGradient id="g-gloss" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="white" stopOpacity="0.68" />
              <stop offset="45%"  stopColor="white" stopOpacity="0.18" />
              <stop offset="100%" stopColor="white" stopOpacity="0"    />
            </linearGradient>

            {/* ClipPath uses the exact same text to mask the gloss layer */}
            <clipPath id="g-textclip">
              <text {...TP}>{msg}</text>
            </clipPath>
          </defs>

          {/* ── LETTERS (bottom to top) ── */}

          {/* Deep 3-D extrusion — darkest navy */}
          <text {...TP} fill="#081520" filter="url(#ft-spray)" transform="translate(11,14)">
            {msg}
          </text>

          {/* Mid extrusion */}
          <text {...TP} fill="#1a3a5c" filter="url(#ft-spray)" transform="translate(6,8)">
            {msg}
          </text>

          {/* Gold/yellow thick outer outline */}
          <text
            {...TP}
            fill="none"
            stroke="#f0b800"
            strokeWidth="24"
            strokeLinejoin="round"
            filter="url(#ft-spray)"
          >
            {msg}
          </text>

          {/* Dark navy inner outline */}
          <text
            {...TP}
            fill="none"
            stroke="#1a3060"
            strokeWidth="13"
            strokeLinejoin="round"
            filter="url(#ft-spray)"
          >
            {msg}
          </text>

          {/* Blue gradient fill */}
          <text {...TP} fill="url(#g-blue)" filter="url(#ft-spray)">
            {msg}
          </text>

          {/* Glossy specular highlight clipped to letter shapes */}
          <rect
            x="0"
            y={TY - FS * 0.95}
            width={VW}
            height={FS * 0.58}
            fill="url(#g-gloss)"
            clipPath="url(#g-textclip)"
          />
        </svg>
      </div>

      <p className="mt-4 text-white/20 font-body text-xs tracking-widest uppercase">
        Adele · 2026 · UK Skatepark
      </p>
    </footer>
  )
}
