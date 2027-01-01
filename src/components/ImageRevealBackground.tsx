import React, { useEffect, useId, useRef, useState } from 'react'

interface ImageRevealBackgroundProps {
  baseImageUrl?: string
  revealImageUrl?: string
  className?: string
}

/**
 * Dual-Image Canvas Spotlight Reveal + Eased SVG Parallax Grid
 * Renders Base Layer (Layer 1), Canvas-masked Reveal Layer (Layer 2),
 * and Parallax Architectural Grid (Layer 3) on desktop viewports (>= 1024px).
 */
export function ImageRevealBackground({
  baseImageUrl = '/images/village-hero.jpg',
  revealImageUrl = '/images/masterplan-3d.jpg',
  className = '',
}: ImageRevealBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const revealLayerRef = useRef<HTMLDivElement | null>(null)
  const patternRef = useRef<SVGPatternElement | null>(null)
  const patternId = useId()

  const [cellSize, setCellSize] = useState<number>(() => {
    if (typeof window === 'undefined') return 48
    return Math.round(Math.min(64, Math.max(36, window.innerWidth * 0.028)))
  })

  useEffect(() => {
    const container = containerRef.current
    const revealEl = revealLayerRef.current
    if (!container || !revealEl) return

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const offscreen = document.createElement('canvas')
    const ctx = offscreen.getContext('2d')
    if (!ctx) return

    const mouse = { x: container.clientWidth * 0.68, y: container.clientHeight * 0.45 }
    const smooth = { x: mouse.x, y: mouse.y }
    const gridOffset = { x: 0, y: 0 }
    let hasMoved = true
    let rafId = 0

    const syncDimensions = () => {
      const w = Math.max(1, container.clientWidth)
      const h = Math.max(1, container.clientHeight)
      // Keep internal mask canvas crisp while avoiding oversized readbacks
      const scale = 0.5
      offscreen.width = Math.max(1, Math.round(w * scale))
      offscreen.height = Math.max(1, Math.round(h * scale))
      setCellSize(Math.round(Math.min(64, Math.max(36, window.innerWidth * 0.028))))
      hasMoved = true
    }

    syncDimensions()

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      hasMoved = true
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('resize', syncDimensions)

    const tick = () => {
      rafId = requestAnimationFrame(tick)
      if (window.innerWidth < 1024) return

      const w = Math.max(1, container.clientWidth)
      const h = Math.max(1, container.clientHeight)

      // Exact ease 0.1 toward cursor
      const dx = mouse.x - smooth.x
      const dy = mouse.y - smooth.y
      smooth.x += dx * 0.1
      smooth.y += dy * 0.1

      // Parallax SVG grid offset toward (cx * 16, cy * 16) with factor 0.06
      const cxNorm = smooth.x / w - 0.5
      const cyNorm = smooth.y / h - 0.5
      const targetGx = cxNorm * 16
      const targetGy = cyNorm * 16
      gridOffset.x += (targetGx - gridOffset.x) * 0.06
      gridOffset.y += (targetGy - gridOffset.y) * 0.06

      if (patternRef.current) {
        patternRef.current.setAttribute('x', gridOffset.x.toFixed(2))
        patternRef.current.setAttribute('y', gridOffset.y.toFixed(2))
      }

      if (!hasMoved && Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25) return
      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) hasMoved = false

      const cw = offscreen.width
      const ch = offscreen.height
      const scaleX = cw / w
      const scaleY = ch / h
      const radiusPx = Math.round(Math.min(420, Math.max(160, window.innerWidth * 0.16)))
      const cx = smooth.x * scaleX
      const cy = smooth.y * scaleY
      const r = radiusPx * scaleX

      ctx.clearRect(0, 0, cw, ch)
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)
      grad.addColorStop(0, 'rgba(255,255,255,1)')
      grad.addColorStop(0.4, 'rgba(255,255,255,1)')
      grad.addColorStop(0.6, 'rgba(255,255,255,0.75)')
      grad.addColorStop(0.75, 'rgba(255,255,255,0.4)')
      grad.addColorStop(0.88, 'rgba(255,255,255,0.12)')
      grad.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, cw, ch)

      const dataUrl = offscreen.toDataURL()
      const maskVal = `url(${dataUrl})`
      revealEl.style.maskImage = maskVal
      revealEl.style.webkitMaskImage = maskVal
      revealEl.style.maskSize = '100% 100%'
      revealEl.style.webkitMaskSize = '100% 100%'
      revealEl.style.maskRepeat = 'no-repeat'
      revealEl.style.webkitMaskRepeat = 'no-repeat'
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', syncDimensions)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={`fv-reveal-bg ${className}`}
      aria-hidden="true"
    >
      {/* Layer 1: Full-bleed Base Image */}
      <div
        className="fv-reveal-layer"
        style={{ backgroundImage: `url(${baseImageUrl})` }}
      />

      {/* Layer 2: Spotlight Canvas-Masked Reveal Image */}
      <div
        ref={revealLayerRef}
        className="fv-reveal-layer fv-reveal-mask"
        style={{ backgroundImage: `url(${revealImageUrl})` }}
      />

      {/* Pure-white architectural luminance scrim so black ink remains ultra-crisp */}
      <div className="fv-white-wash" />

      {/* Layer 3: Subtle Parallax SVG Architectural Grid (opacity 0.10, stroke #64748b) */}
      <svg className="fv-parallax-grid" width="100%" height="100%">
        <defs>
          <pattern
            ref={patternRef}
            id={patternId}
            width={cellSize}
            height={cellSize}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={`M ${cellSize} 0 L 0 0 0 ${cellSize}`}
              fill="none"
              stroke="#64748b"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  )
}
