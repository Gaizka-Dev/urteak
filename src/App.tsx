import { useState } from 'react'
import { I18nProvider } from './i18n'
import IntroScreen from './components/IntroScreen'
import HeroSection from './components/HeroSection'
import EventDetails from './components/EventDetails'
import Activities from './components/Activities'
import LocationMap from './components/LocationMap'
import Footer from './components/Footer'
import LanguageSwitcher from './components/LanguageSwitcher'

// Global star field — different seed offsets from EventDetails/LocationMap
const GLOBAL_STARS = Array.from({ length: 160 }, (_, i) => ({
  x:    Math.abs(Math.sin(i * 197.3 + 17) * 100),
  y:    Math.abs(Math.cos(i * 73.9  + 43) * 100),
  size: 0.4 + (i % 4) * 0.45,
  cls:  ['star-a', 'star-b', 'star-c'][i % 3] as string,
}))

// Sparse milky-way band for the global background
const GLOBAL_MILKY = Array.from({ length: 70 }, (_, i) => ({
  x:       3  + (i * 1.37) % 94,
  y:       60 + (i * 0.52) % 28 + Math.sin(i * 0.85) * 8,
  size:    0.3 + (i % 4) * 0.2,
  opacity: 0.08 + (i % 5) * 0.05,
}))

export default function App() {
  const [showMain, setShowMain] = useState(false)

  return (
    <I18nProvider>
      {!showMain ? (
        <IntroScreen onEnter={() => setShowMain(true)} />
      ) : (
        <main
          className="relative min-h-screen overflow-x-hidden"
          style={{ background: '#0d0d1a' }}
        >
          {/* ── Global fixed star background — sits behind all sections ── */}
          <div
            className="fixed inset-0 pointer-events-none"
            style={{ zIndex: 0 }}
            aria-hidden
          >
            {GLOBAL_STARS.map((s, i) => (
              <div
                key={i}
                className={`absolute rounded-full bg-white ${s.cls}`}
                style={{
                  left: `${s.x}%`, top: `${s.y}%`,
                  width: `${s.size}px`, height: `${s.size}px`,
                }}
              />
            ))}
            {GLOBAL_MILKY.map((s, i) => (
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
            {/* Scattered accent planets for the global bg */}
            <div className="absolute rounded-full animate-float" style={{
              top: '18%', left: '88%', width: 22, height: 22,
              background: 'radial-gradient(circle at 35% 28%, #c4b5fd, #5b21b6)',
              boxShadow: '0 0 10px rgba(124,58,237,0.4)',
              animationDelay: '1.2s',
            }} />
            <div className="absolute rounded-full animate-float" style={{
              top: '72%', left: '5%', width: 16, height: 16,
              background: 'radial-gradient(circle at 38% 30%, #5eead4, #0f766e)',
              boxShadow: '0 0 8px rgba(20,184,166,0.4)',
              animationDelay: '2.3s',
            }} />
            <div className="absolute rounded-full animate-float" style={{
              top: '45%', left: '92%', width: 12, height: 12,
              background: 'radial-gradient(circle at 38% 28%, #fda4af, #9f1239)',
              boxShadow: '0 0 6px rgba(244,63,94,0.4)',
              animationDelay: '0.6s',
            }} />
          </div>

          {/* ── Page content — z-10 so it renders above the fixed star layer ── */}
          <div className="relative" style={{ zIndex: 1 }}>
            <LanguageSwitcher />
            <HeroSection />
            <EventDetails />
            <Activities />
            <LocationMap />
            <Footer />
          </div>
        </main>
      )}
    </I18nProvider>
  )
}
