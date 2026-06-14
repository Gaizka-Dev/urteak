import React, { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useI18n } from '../i18n'

// Fix Leaflet's broken default icon paths when bundled with Vite
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: new URL('leaflet/dist/images/marker-icon-2x.png', import.meta.url).href,
  iconUrl:       new URL('leaflet/dist/images/marker-icon.png',   import.meta.url).href,
  shadowUrl:     new URL('leaflet/dist/images/marker-shadow.png', import.meta.url).href,
})

const LAT = 43.372478950409125
const LNG = -2.9982588874477636

// ── Static space background (offset seeds so it looks different from EventDetails) ──
const STARS = Array.from({ length: 120 }, (_, i) => ({
  x:    Math.abs(Math.sin(i * 137.5 + 180) * 100),
  y:    Math.abs(Math.cos(i * 97.3  + 90)  * 100),
  size: 0.5 + (i % 4) * 0.5,
  cls:  ['star-a', 'star-b', 'star-c'][i % 3] as string,
}))

const MILKY_WAY = Array.from({ length: 90 }, (_, i) => ({
  x:       4  + (i * 1.05) % 92,
  y:       52 + (i * 0.38) % 22 + Math.sin(i * 0.65) * 6,
  size:    0.3 + (i % 5) * 0.25,
  opacity: 0.1 + (i % 6)  * 0.07,
}))

const SHOOTING_STARS_CFG = [
  { top: '6%',  left: '4%',  width: 240, duration: '30s', delay: '4s',   angle: -28, dx: '56vw', dy: '22vh' },
  { top: '42%', left: '-3%', width: 200, duration: '20s', delay: '18s',  angle: -38, dx: '50vw', dy: '32vh' },
]

export default function LocationMap() {
  const { t } = useI18n()

  useEffect(() => {
    window.dispatchEvent(new Event('resize'))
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

      {/* Planet 1: orange/amber — top left */}
      <div
        className="absolute rounded-full animate-float pointer-events-none"
        style={{
          top: '5%', left: '5%', width: 60, height: 60,
          background: 'radial-gradient(circle at 35% 30%, #fcd34d, #b45309)',
          boxShadow: '0 0 25px rgba(251,191,36,0.45)',
          animationDelay: '0.8s',
        }}
      />

      {/* Planet 2: indigo small — top right */}
      <div
        className="absolute rounded-full animate-float pointer-events-none"
        style={{
          top: '8%', right: '7%', width: 36, height: 36,
          background: 'radial-gradient(circle at 38% 30%, #818cf8, #312e81)',
          boxShadow: '0 0 16px rgba(99,102,241,0.45)',
          animationDelay: '1.6s',
        }}
      />

      {/* Planet 3: teal large — bottom right */}
      <div className="absolute pointer-events-none" style={{ bottom: '10%', right: '4%' }}>
        <div className="relative animate-float" style={{ width: 70, height: 70, animationDelay: '0.4s' }}>
          {/* Ring */}
          <div style={{
            position: 'absolute', width: '170%', height: '170%',
            top: '-35%', left: '-35%',
            border: '2.5px solid rgba(94,234,212,0.4)', borderRadius: '50%',
            transform: 'scaleY(0.3) rotate(-15deg)',
          }} />
          <div className="absolute inset-0 rounded-full" style={{
            background: 'radial-gradient(circle at 34% 28%, #5eead4, #0f766e)',
            boxShadow: '0 0 25px rgba(20,184,166,0.5)',
          }} />
          <div style={{
            position: 'absolute', width: '170%', height: '170%',
            top: '-35%', left: '-35%',
            border: '2.5px solid rgba(110,231,183,0.6)', borderRadius: '50%',
            transform: 'scaleY(0.3) rotate(-15deg)',
            clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
          }} />
        </div>
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col flex-1 justify-center px-4 py-16 max-w-4xl mx-auto w-full">
        <h2 className="font-marker text-4xl md:text-5xl text-neon-lime glow-lime mb-4 text-center">
          {t.location.title}
        </h2>

        <div className="text-center mb-8">
          <p className="font-body font-800 text-white text-2xl">{t.location.name}</p>
          <p className="font-body text-white/50 text-sm mt-1">{t.location.address}</p>
        </div>

        <div
          className="rounded-2xl overflow-hidden border border-dark-border"
          style={{ boxShadow: '0 0 30px rgba(168,255,0,0.15)' }}
        >
          <MapContainer
            center={[LAT, LNG]}
            zoom={16}
            scrollWheelZoom={false}
            style={{ height: '380px', width: '100%' }}
            className="z-0"
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            <Marker position={[LAT, LNG]}>
              <Popup>
                <strong>{t.location.name}</strong>
                <br />
                {t.location.address}
              </Popup>
            </Marker>
          </MapContainer>
        </div>

        <div className="text-center mt-8 pb-4">
          <a
            href={t.location.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-body font-700 text-dark-bg bg-neon-lime
                       hover:scale-105 active:scale-95 transition-transform duration-150
                       shadow-[0_0_20px_rgba(168,255,0,0.4)]"
          >
            <span>🗺️</span>
            {t.location.directionsText}
          </a>
        </div>
      </div>

    </section>
  )
}
