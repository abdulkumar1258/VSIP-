import React, { useEffect, useRef, useState } from 'react'
import { Icon, VsipSmileBadge } from './Icons'
import { AnimatedNumber, NumberCurrency } from './NumberUI'
import type { Translation } from '../i18n'
import { PILOT_VILLAGE } from '../data/villageData'
import type { PageId } from './HeroOverview'

interface NightToDayHeroProps {
  t: Translation
  activeHh: number
  projectCount: number
  yearlyPool: number
  onNavigate: (page: PageId) => void
}

export function NightToDayHero({
  t,
  activeHh,
  projectCount,
  yearlyPool,
  onNavigate,
}: NightToDayHeroProps) {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const cardRef = useRef<HTMLDivElement | null>(null)
  const starCanvasRef = useRef<HTMLCanvasElement | null>(null)

  // Normalized scroll progress: 0 = Night, 0.5 = Dawn, 1 = Full Daylight
  const [progress, setProgress] = useState(0.08)
  const [autoPreview, setAutoPreview] = useState(false)

  // Smoothed cursor coordinates (-1 to 1)
  const targetTilt = useRef({ x: 0, y: 0 })
  const currentTilt = useRef({ x: 0, y: 0 })
  const [glare, setGlare] = useState({ x: 50, y: 35, active: false })

  // 1. Scroll-triggered Night-to-Day cinematic interpolation
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setProgress(1)
      return
    }
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = stageRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        // Smooth progress as user scrolls through the cinematic stage
        const totalTravel = Math.max(260, el.offsetHeight - window.innerHeight * 0.45)
        const scrolled = -rect.top
        const p = Math.max(0, Math.min(1, scrolled / totalTravel))
        setProgress(p)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Optional click-to-play preview scrub from Night -> Day
  useEffect(() => {
    if (!autoPreview) return
    let raf = 0
    const start = performance.now()
    const duration = 3400
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      // Ease in-out cubic
      const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
      setProgress(eased)
      if (p < 1) raf = requestAnimationFrame(tick)
      else setAutoPreview(false)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [autoPreview])

  // 2. Smooth 3D spring cursor-tilt for glass hero card
  useEffect(() => {
    let raf = 0
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const loop = () => {
      const card = cardRef.current
      if (card && !prefersReduced) {
        currentTilt.current.x += (targetTilt.current.x - currentTilt.current.x) * 0.085
        currentTilt.current.y += (targetTilt.current.y - currentTilt.current.y) * 0.085
        const rx = (-currentTilt.current.y * 8.5).toFixed(2)
        const ry = (currentTilt.current.x * 10.5).toFixed(2)
        card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`
        card.style.setProperty('--px', `${(currentTilt.current.x * 18).toFixed(1)}px`)
        card.style.setProperty('--py', `${(currentTilt.current.y * 14).toFixed(1)}px`)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  // 3. Ambient 3D starfield / solar pollen particle canvas
  useEffect(() => {
    const canvas = starCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const stars = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.72,
      r: 0.9 + Math.random() * 1.9,
      phase: Math.random() * Math.PI * 2,
      depth: 0.35 + Math.random() * 0.9,
    }))

    let raf = 0
    const draw = (now: number) => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
        canvas.width = Math.round(rect.width * dpr)
        canvas.height = Math.round(rect.height * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, rect.width, rect.height)

      const starAlpha = Math.max(0, 1 - progress * 1.65)
      if (starAlpha > 0.02) {
        stars.forEach((s) => {
          const twinkle = 0.45 + 0.55 * Math.sin(now * 0.002 + s.phase)
          const ox = -currentTilt.current.x * 18 * s.depth
          const oy = -currentTilt.current.y * 12 * s.depth
          ctx.beginPath()
          ctx.arc(s.x * rect.width + ox, s.y * rect.height + oy, s.r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(232, 248, 240, ${starAlpha * twinkle * 0.85})`
          ctx.fill()
        })
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [progress])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    targetTilt.current = { x: Math.max(-1, Math.min(1, nx)), y: Math.max(-1, Math.min(1, ny)) }
    setGlare({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    })
  }

  const handlePointerLeave = () => {
    targetTilt.current = { x: 0, y: 0 }
    setGlare((g) => ({ ...g, active: false }))
  }

  // Smooth Night (0) -> Dawn (0.5) -> Day (1) color interpolation helpers
  const lerp = (a: number, b: number, tVal: number) => a + (b - a) * tVal
  const lerpRgb = (c1: [number, number, number], c2: [number, number, number], c3: [number, number, number], p: number) => {
    const seg = p < 0.5 ? p * 2 : (p - 0.5) * 2
    const a = p < 0.5 ? c1 : c2
    const b = p < 0.5 ? c2 : c3
    return `rgb(${Math.round(lerp(a[0], b[0], seg))}, ${Math.round(lerp(a[1], b[1], seg))}, ${Math.round(lerp(a[2], b[2], seg))})`
  }

  const skyTop = lerpRgb([9, 20, 16], [26, 62, 47], [216, 232, 224], progress)
  const skyMid = lerpRgb([16, 42, 31], [96, 86, 52], [234, 241, 237], progress)
  const skyGlow = lerpRgb([24, 68, 50], [217, 130, 54], [248, 228, 186], progress)

  // Image lighting morph from moody dusk/night -> golden dawn -> clear crisp day
  const imgBrightness = lerp(0.42, 1.06, progress).toFixed(2)
  const imgSaturate = lerp(0.68, 1.08, progress).toFixed(2)
  const imgContrast = lerp(1.18, 1.02, progress).toFixed(2)

  // Rising sun arc
  const sunX = lerp(16, 78, progress)
  const sunY = lerp(78, 18, Math.sin(progress * Math.PI * 0.72))
  const sunOpacity = Math.max(0.2, Math.min(1, progress * 1.45))

  const phaseLabel =
    progress < 0.33
      ? 'Night · Quiet Baseline'
      : progress < 0.7
      ? 'Dawn · Community Planning'
      : 'Daylight · Smart Village Vision'

  const greetingText = (() => {
    const hr = new Date().getHours()
    if (hr < 12) return 'Good Morning · Village Smile Hub'
    if (hr < 17) return 'Good Afternoon · Village Smile Hub'
    return 'Good Evening · Village Smile Hub'
  })()

  return (
    <section
      ref={stageRef}
      className="ntd-stage"
      aria-label="VSIP Society 3D glass hero with night-to-day scroll transition"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div
        className="ntd-viewport"
        style={{
          background: `linear-gradient(180deg, ${skyTop} 0%, ${skyMid} 52%, ${skyGlow} 100%)`,
        }}
      >
        {/* Ambient Starfield Canvas */}
        <canvas ref={starCanvasRef} className="ntd-stars" aria-hidden="true" />

        {/* Rising Solar Orb */}
        <div
          className="ntd-sun"
          aria-hidden="true"
          style={{
            left: `${sunX}%`,
            top: `${sunY}%`,
            opacity: sunOpacity,
            boxShadow: `0 0 ${Math.round(48 + progress * 72)}px ${Math.round(18 + progress * 24)}px rgba(235, 145, 58, ${lerp(0.25, 0.55, progress).toFixed(2)})`,
          }}
        />

        {/* Hero Village Photography Morphing Night -> Day */}
        <img
          src="/images/village-hero.jpg"
          alt="Smart Indian village aerial view transitioning from night to daylight"
          className="ntd-photo"
          style={{
            filter: `brightness(${imgBrightness}) saturate(${imgSaturate}) contrast(${imgContrast})`,
          }}
        />

        {/* Soft readable scrim adapting from Night to Day */}
        <div
          className="ntd-scrim"
          style={{
            background: `linear-gradient(180deg, rgba(10, 26, 19, ${lerp(0.55, 0.18, progress).toFixed(2)}) 0%, rgba(10, 26, 19, ${lerp(0.72, 0.52, progress).toFixed(2)}) 62%, rgba(10, 26, 19, ${lerp(0.92, 0.78, progress).toFixed(2)}) 100%)`,
          }}
        />

        {/* 3D Cursor-Reactive Glass Hero Card */}
        <div className="ntd-content">
          <div ref={cardRef} className="glass-hero-card">
            {/* Specular Cursor Glare */}
            <div
              className="glass-glare"
              aria-hidden="true"
              style={{
                opacity: glare.active ? 1 : 0.35,
                background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.04) 36%, transparent 66%)`,
              }}
            />

            <div className="glass-inner-grid">
              <div className="glass-left">
                <div className="smile-pill-hero">
                  <VsipSmileBadge size={26} />
                  <span>{greetingText}</span>
                </div>
                <div className="type-label-pill">
                  <Icon name="sprout" size={16} />
                  <span>{PILOT_VILLAGE.state} · 60–30–10 Civic System</span>
                </div>

                {/* Tier 1: Monumental 124px Headline (fluid clamp) */}
                <h1 className="type-display">{t.appName}</h1>

                {/* Tier 2: 30px Body Lead (fluid clamp) */}
                <p className="type-lead">{t.mission}</p>

                <div className="glass-actions">
                  <button
                    type="button"
                    className="btn btn-cta"
                    onClick={() => onNavigate('studio3d')}
                  >
                    <Icon name="cube" size={18} />
                    <span>{t.heroCta3d}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-glass"
                    onClick={() => onNavigate('vsip')}
                  >
                    <Icon name="wallet" size={18} />
                    <span>{t.heroCtaCalc}</span>
                  </button>
                </div>
              </div>

              {/* Floating Parallax KPI Glass Sub-Cards */}
              <div className="glass-right" aria-label="Village quick indicators">
                <div className="glass-float-card">
                  <span className="glass-stat-k">Households</span>
                  <strong className="glass-stat-v num-tabular">
                    <AnimatedNumber value={activeHh} />
                    <span style={{ fontSize: '0.68em', opacity: 0.7, fontWeight: 500 }}>
                      {' '}/ {PILOT_VILLAGE.registeredHouseholds}
                    </span>
                  </strong>
                  <span className="glass-stat-sub">Voluntary · Template</span>
                </div>
                <div className="glass-float-card delay">
                  <span className="glass-stat-k">Project Pipeline</span>
                  <strong className="glass-stat-v num-tabular">
                    <AnimatedNumber value={projectCount} format={(n) => String(Math.round(n)).padStart(2, '0')} />
                  </strong>
                  <span className="glass-stat-sub">11-Stage Workflow</span>
                </div>
                <div className="glass-float-card span2">
                  <div>
                    <span className="glass-stat-k">Simulated Annual VSIP Pool</span>
                    <div style={{ marginTop: 2 }}>
                      <NumberCurrency amount={yearlyPool} compact size="lg" light />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-cta"
                    onClick={() => onNavigate('projects')}
                  >
                    View <Icon name="arrowRight" size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Cinematic Night-to-Day Scroll Indicator & Interactive Scrub Control */}
          <div className="ntd-control-bar" aria-label="Night to day transition control">
            <div className="ntd-phase-label">
              <Icon name={progress < 0.45 ? 'moon' : 'sun'} size={15} />
              <span className="mono">{phaseLabel}</span>
            </div>
            <div className="ntd-scrub-wrap">
              <span className="ntd-scrub-end">Night</span>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(progress * 100)}
                onChange={(e) => {
                  setAutoPreview(false)
                  setProgress(+e.target.value / 100)
                }}
                className="ntd-slider"
                aria-label="Scrub night to day lighting transition"
              />
              <span className="ntd-scrub-end">Day</span>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-glass"
              onClick={() => {
                setProgress(0)
                setAutoPreview(true)
              }}
            >
              <Icon name="spark" size={14} /> Replay Dawn
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
