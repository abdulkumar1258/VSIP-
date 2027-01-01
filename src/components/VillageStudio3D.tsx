import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from './Icons'
import { ActionButton } from './ActionButton'
import { formatINR } from '../data/villageData'

type LayerKey =
  | 'boundary'
  | 'terrain'
  | 'houses'
  | 'roads'
  | 'water'
  | 'solar'
  | 'education'
  | 'health'
  | 'agriculture'
  | 'environment'
  | 'waste'

type ModelStatus =
  | 'Existing & Verified'
  | 'Existing · Unverified'
  | 'Proposed Concept'
  | 'Approved Project'
  | 'Under Construction'
  | 'Completed & Inspected'

type AssetKind =
  | 'house'
  | 'school'
  | 'health'
  | 'hall'
  | 'solar'
  | 'market'
  | 'waste'
  | 'recharge'
  | 'storage'
  | 'park'

interface VillageAsset {
  id: string
  name: string
  kind: AssetKind
  layer: LayerKey
  x: number // -10 to 10 grid coords (1 unit ≈ 20m schematic)
  y: number // -10 to 10
  w: number
  d: number
  h: number
  status: ModelStatus
  estimatedCost: number
  isProposed: boolean
  solarRoof?: boolean
  notes: string
}

const LAYER_META: { key: LayerKey; label: string; color: string }[] = [
  { key: 'boundary', label: 'Boundary', color: '#2b5f46' },
  { key: 'terrain', label: 'Terrain & Contours', color: '#7a9483' },
  { key: 'houses', label: 'Houses', color: '#d98a5f' },
  { key: 'roads', label: 'Roads & Drainage', color: '#5c6a73' },
  { key: 'water', label: 'Pond & Water', color: '#2e7fb0' },
  { key: 'solar', label: 'Solar Microgrid', color: '#21547c' },
  { key: 'education', label: 'Education', color: '#c49635' },
  { key: 'health', label: 'Healthcare', color: '#2d8a64' },
  { key: 'agriculture', label: 'Farms & Irrigation', color: '#558c42' },
  { key: 'environment', label: 'Trees & Parks', color: '#2f7241' },
  { key: 'waste', label: 'Waste Mgmt', color: '#6b7078' },
]

const STATUS_BADGE_MAP: Record<ModelStatus, string> = {
  'Existing & Verified': 'badge-verified',
  'Existing · Unverified': 'badge-estimated',
  'Proposed Concept': 'badge-proposed',
  'Approved Project': 'badge-approved',
  'Under Construction': 'badge-funded',
  'Completed & Inspected': 'badge-verified',
}

const INITIAL_ASSETS: VillageAsset[] = [
  // Existing Residential Cluster
  { id: 'H-01', name: 'Existing House Block A1', kind: 'house', layer: 'houses', x: -5.4, y: -3.4, w: 1.5, d: 1.3, h: 0.95, status: 'Existing · Unverified', estimatedCost: 0, isProposed: false, notes: 'Requires surveyed footprint verification.' },
  { id: 'H-02', name: 'Existing House Block A2', kind: 'house', layer: 'houses', x: -3.4, y: -3.4, w: 1.4, d: 1.3, h: 0.85, status: 'Existing · Unverified', estimatedCost: 0, isProposed: false, notes: 'Connected to Ward 1 lane.' },
  { id: 'H-03', name: 'Existing House Block A3', kind: 'house', layer: 'houses', x: -5.4, y: -1.4, w: 1.5, d: 1.2, h: 0.9, status: 'Existing · Unverified', estimatedCost: 0, isProposed: false, notes: 'Eligible for drainage upgrade check.' },
  { id: 'H-04', name: 'Existing House Block B1', kind: 'house', layer: 'houses', x: -3.4, y: -1.4, w: 1.4, d: 1.2, h: 1.0, status: 'Existing & Verified', estimatedCost: 0, isProposed: false, solarRoof: true, notes: 'Rooftop solar pilot concept.' },
  { id: 'H-05', name: 'Existing House Block B2', kind: 'house', layer: 'houses', x: -1.4, y: -3.4, w: 1.4, d: 1.2, h: 0.9, status: 'Existing · Unverified', estimatedCost: 0, isProposed: false, notes: 'Adjacent to main paved road.' },
  { id: 'H-06', name: 'Existing House Block C1', kind: 'house', layer: 'houses', x: -5.4, y: 1.8, w: 1.5, d: 1.3, h: 0.85, status: 'Existing · Unverified', estimatedCost: 0, isProposed: false, notes: 'Ward 3 residential cluster.' },
  // Proposed Smart Homes
  { id: 'HP-01', name: 'Proposed Eco-Home P1', kind: 'house', layer: 'houses', x: -3.4, y: 1.8, w: 1.4, d: 1.3, h: 1.1, status: 'Proposed Concept', estimatedCost: 350000, isProposed: true, solarRoof: true, notes: 'Concept rainwater + rooftop solar template.' },
  { id: 'HP-02', name: 'Proposed Eco-Home P2', kind: 'house', layer: 'houses', x: -1.4, y: -1.4, w: 1.4, d: 1.2, h: 1.05, status: 'Proposed Concept', estimatedCost: 350000, isProposed: true, solarRoof: true, notes: 'PMAY-G convergence concept.' },
  // Public Facilities
  { id: 'EDU-01', name: 'Primary School & Digital Library', kind: 'school', layer: 'education', x: 2.2, y: -5.2, w: 3.1, d: 2.0, h: 1.35, status: 'Existing & Verified', estimatedCost: 520000, isProposed: false, solarRoof: true, notes: 'Proposed digital hub & STEM room retrofit (PRJ-04).' },
  { id: 'HLT-01', name: 'Primary Health Sub-Centre', kind: 'health', layer: 'health', x: 5.8, y: -4.8, w: 2.4, d: 1.9, h: 1.25, status: 'Proposed Concept', estimatedCost: 840000, isProposed: true, solarRoof: true, notes: 'Wheelchair ramp, veranda & monthly camp desk.' },
  { id: 'HALL-01', name: 'Village Community Hall', kind: 'hall', layer: 'education', x: -0.9, y: -6.0, w: 2.4, d: 1.7, h: 1.45, status: 'Existing & Verified', estimatedCost: 0, isProposed: false, solarRoof: true, notes: 'Gram Sabha meetings & society office venue.' },
  { id: 'MKT-01', name: 'Agri Service & Cold Storage Hub', kind: 'market', layer: 'agriculture', x: -4.8, y: -6.1, w: 2.6, d: 1.8, h: 1.4, status: 'Proposed Concept', estimatedCost: 920000, isProposed: true, solarRoof: true, notes: 'Shared equipment, e-Mandi desk & small cold chain.' },
  // Energy & Water & Waste
  { id: 'SOL-01', name: 'Community Solar Microgrid Array', kind: 'solar', layer: 'solar', x: -6.5, y: 5.6, w: 3.8, d: 2.6, h: 0.75, status: 'Proposed Concept', estimatedCost: 680000, isProposed: true, solarRoof: true, notes: 'Clean power for water pump, streetlights & hub.' },
  { id: 'WST-01', name: 'Waste Segregation & Compost Shed', kind: 'waste', layer: 'waste', x: -8.0, y: -2.0, w: 1.8, d: 2.2, h: 1.0, status: 'Approved Project', estimatedCost: 295000, isProposed: true, notes: 'SHG-operated wet/dry composting unit (PRJ-05).' },
  { id: 'RCH-01', name: 'Rainwater Recharge Pit', kind: 'recharge', layer: 'water', x: 6.4, y: 2.0, w: 1.4, d: 1.4, h: 0.35, status: 'Proposed Concept', estimatedCost: 145000, isProposed: true, notes: 'Captures road stormwater runoff into aquifer.' },
]

const TREES: [number, number, number][] = [
  [-8.6, 8.2, 0.9], [-7.2, 8.6, 0.75], [0.8, 0.2, 0.85], [6.8, -1.6, 0.95],
  [7.8, -0.4, 0.8], [8.2, 1.4, 0.85], [7.9, 3.8, 0.9], [6.2, 6.2, 1.0],
  [4.8, 7.6, 0.85], [2.4, 7.8, 0.75], [-8.6, -5.8, 0.95], [-8.3, 1.5, 0.8],
  [0.2, -7.8, 0.9], [3.6, -7.8, 0.85], [7.6, -7.2, 0.95], [1.4, 3.8, 0.7],
]

const NEW_BUILDING_TEMPLATES: Record<
  'house' | 'solar' | 'health' | 'storage' | 'recharge' | 'park',
  { label: string; layer: LayerKey; w: number; d: number; h: number; cost: number; solarRoof?: boolean }
> = {
  house: { label: 'Smart House', layer: 'houses', w: 1.4, d: 1.2, h: 1.0, cost: 350000, solarRoof: true },
  solar: { label: 'Solar Array', layer: 'solar', w: 2.4, d: 1.6, h: 0.65, cost: 420000, solarRoof: true },
  health: { label: 'Health Post', layer: 'health', w: 1.9, d: 1.6, h: 1.1, cost: 650000, solarRoof: true },
  storage: { label: 'Cold Storage', layer: 'agriculture', w: 2.2, d: 1.8, h: 1.35, cost: 780000, solarRoof: true },
  recharge: { label: 'Recharge Pit', layer: 'water', w: 1.3, d: 1.3, h: 0.35, cost: 120000 },
  park: { label: 'Green Park', layer: 'environment', w: 2.2, d: 2.0, h: 0.25, cost: 95000 },
}

interface VillageStudio3DProps {
  onAudit: (action: string) => void
  canEdit: boolean
}

export function VillageStudio3D({ onAudit, canEdit }: VillageStudio3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [viewMode, setViewMode] = useState<'interactive' | 'concept'>('interactive')
  const [scenario, setScenario] = useState<'proposed' | 'current' | 'diff'>('proposed')
  const [assets, setAssets] = useState<VillageAsset[]>(INITIAL_ASSETS)
  const [selectedId, setSelectedId] = useState<string | null>('EDU-01')
  const [tool, setTool] = useState<'select' | 'add' | 'move' | 'measure'>('select')
  const [addKind, setAddKind] = useState<keyof typeof NEW_BUILDING_TEMPLATES>('house')
  const [measurePts, setMeasurePts] = useState<{ x: number; y: number }[]>([])

  // Camera state
  const [yaw, setYaw] = useState(0.68) // radians
  const [pitch, setPitch] = useState(0.56) // 0.26 eye-level .. 0.95 high aerial
  const [zoom, setZoom] = useState(1.0)
  const [autoRotate, setAutoRotate] = useState(false)

  // Layers
  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({
    boundary: true,
    terrain: true,
    houses: true,
    roads: true,
    water: true,
    solar: true,
    education: true,
    health: true,
    agriculture: true,
    environment: true,
    waste: true,
  })

  const dragRef = useRef<{
    active: boolean
    moved: boolean
    lastX: number
    lastY: number
  }>({ active: false, moved: false, lastX: 0, lastY: 0 })

  const hitRegionsRef = useRef<{ id: string; cx: number; cy: number; r: number }[]>([])
  const rippleTimeRef = useRef(0)

  const selectedAsset = useMemo(
    () => assets.find((a) => a.id === selectedId) || null,
    [assets, selectedId],
  )

  const totalProposedCost = useMemo(
    () => assets.filter((a) => a.isProposed).reduce((s, a) => s + a.estimatedCost, 0),
    [assets],
  )

  const measuredStats = useMemo(() => {
    if (measurePts.length < 2) return null
    const [a, b] = measurePts
    const dx = (b.x - a.x) * 20 // 1 unit = 20m schematic
    const dy = (b.y - a.y) * 20
    const dist = Math.hypot(dx, dy)
    const rectArea = Math.abs(dx * dy)
    return { dist: Math.round(dist), area: Math.round(rectArea) }
  }, [measurePts])

  const projectPoint = useCallback(
    (wx: number, wy: number, wz: number, cx: number, cy: number, scale: number) => {
      const cosY = Math.cos(yaw)
      const sinY = Math.sin(yaw)
      const rx = wx * cosY - wy * sinY
      const ry = wx * sinY + wy * cosY
      const sx = cx + rx * scale
      const sy = cy + (ry * pitch - wz * (1.18 - pitch * 0.45)) * scale
      const depth = ry - wz * 0.25
      return { x: sx, y: sy, depth }
    },
    [yaw, pitch],
  )

  // Approximate inverse projection on z=0 plane for click/place/measure
  const screenToWorld = useCallback(
    (sx: number, sy: number, cx: number, cy: number, scale: number) => {
      const rx = (sx - cx) / scale
      const ry = (sy - cy) / (scale * pitch)
      const cosY = Math.cos(-yaw)
      const sinY = Math.sin(-yaw)
      const wx = rx * cosY - ry * sinY
      const wy = rx * sinY + ry * cosY
      return {
        x: Math.max(-8.8, Math.min(8.8, wx)),
        y: Math.max(-8.8, Math.min(8.8, wy)),
      }
    },
    [yaw, pitch],
  )

  // Auto rotation animation
  useEffect(() => {
    if (!autoRotate || viewMode !== 'interactive') return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      setYaw((y) => y + dt * 0.16)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [autoRotate, viewMode])

  // Draw the 3D scene
  useEffect(() => {
    if (viewMode !== 'interactive') return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark'

    const drawPoly = (
      pts: { x: number; y: number }[],
      fill: string,
      stroke?: string,
      lw = 1,
    ) => {
      if (pts.length < 2) return
      ctx.beginPath()
      ctx.moveTo(pts[0].x, pts[0].y)
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y)
      ctx.closePath()
      ctx.fillStyle = fill
      ctx.fill()
      if (stroke) {
        ctx.strokeStyle = stroke
        ctx.lineWidth = lw
        ctx.stroke()
      }
    }

    const render = (now: number) => {
      rippleTimeRef.current = now * 0.002
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
        canvas.width = Math.round(rect.width * dpr)
        canvas.height = Math.round(rect.height * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const W = rect.width
      const H = rect.height
      const cx = W / 2
      const cy = H * 0.53
      const scale = Math.min(W, H) * 0.044 * zoom

      // Clear
      ctx.clearRect(0, 0, W, H)

      // Soft studio backdrop gradient
      const bgGrad = ctx.createRadialGradient(cx, cy * 0.78, 20, cx, cy, Math.max(W, H) * 0.78)
      if (isDark) {
        bgGrad.addColorStop(0, '#1a3026')
        bgGrad.addColorStop(1, '#0b1410')
      } else {
        bgGrad.addColorStop(0, '#f4f7f5')
        bgGrad.addColorStop(1, '#cbd8d1')
      }
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, W, H)

      const p = (x: number, y: number, z = 0) => projectPoint(x, y, z, cx, cy, scale)

      // 1. Cutaway Terrain Base Slab
      const S = 10
      const baseDepth = 0.85
      const topCorners = [p(-S, -S, 0), p(S, -S, 0), p(S, S, 0), p(-S, S, 0)]
      const botCorners = [p(-S, -S, -baseDepth), p(S, -S, -baseDepth), p(S, S, -baseDepth), p(-S, S, -baseDepth)]

      // Ground drop shadow
      const shCorners = [p(-S + 0.5, -S + 0.5, -1.2), p(S + 0.7, -S + 0.5, -1.2), p(S + 0.7, S + 0.7, -1.2), p(-S + 0.5, S + 0.7, -1.2)]
      drawPoly(shCorners, isDark ? 'rgba(0,0,0,0.45)' : 'rgba(18,40,28,0.14)')

      // Side earth faces (draw back-to-front by edge midpoint depth)
      const sides = [
        { pts: [topCorners[0], topCorners[1], botCorners[1], botCorners[0]], d: (topCorners[0].depth + topCorners[1].depth) / 2, c: '#5b5649' },
        { pts: [topCorners[1], topCorners[2], botCorners[2], botCorners[1]], d: (topCorners[1].depth + topCorners[2].depth) / 2, c: '#48453b' },
        { pts: [topCorners[2], topCorners[3], botCorners[3], botCorners[2]], d: (topCorners[2].depth + topCorners[3].depth) / 2, c: '#3d3b32' },
        { pts: [topCorners[3], topCorners[0], botCorners[0], botCorners[3]], d: (topCorners[3].depth + topCorners[0].depth) / 2, c: '#504c41' },
      ].sort((a, b) => a.d - b.d)
      sides.forEach((s) => drawPoly(s.pts, s.c, 'rgba(0,0,0,0.18)', 0.7))

      // Top Terrain Plane
      drawPoly(topCorners, isDark ? '#1e3529' : '#dce8d7', isDark ? '#2e4e3d' : '#a7be9f', 1.2)

      // Subtle Grid & Elevation Contours
      if (layers.terrain) {
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(20,69,47,0.08)'
        ctx.lineWidth = 0.8
        for (let i = -8; i <= 8; i += 2) {
          const a = p(i, -S, 0.01)
          const b = p(i, S, 0.01)
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
          const c = p(-S, i, 0.01)
          const d = p(S, i, 0.01)
          ctx.beginPath()
          ctx.moveTo(c.x, c.y)
          ctx.lineTo(d.x, d.y)
          ctx.stroke()
        }
        // Subtle green elevation contour hill
        const contourPts: { x: number; y: number }[] = []
        for (let i = 0; i < 20; i++) {
          const ang = (i / 20) * Math.PI * 2
          contourPts.push(p(4.8 + Math.cos(ang) * 3.4, -5.2 + Math.sin(ang) * 2.5, 0.02))
        }
        drawPoly(contourPts, isDark ? 'rgba(60,130,90,0.16)' : 'rgba(130,178,120,0.22)')
      }

      // 2. Village Survey Boundary (Dashed)
      if (layers.boundary) {
        const bPts = [p(-9.3, -9.3, 0.03), p(9.3, -9.3, 0.03), p(9.3, 9.3, 0.03), p(-9.3, 9.3, 0.03)]
        ctx.save()
        ctx.setLineDash([7, 5])
        ctx.strokeStyle = isDark ? '#6bd3a2' : '#14452f'
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(bPts[0].x, bPts[0].y)
        bPts.slice(1).forEach((pt) => ctx.lineTo(pt.x, pt.y))
        ctx.closePath()
        ctx.stroke()
        ctx.restore()
      }

      // 3. Agricultural Fields & Irrigation
      if (layers.agriculture) {
        const farmPlots = [
          { x: -1.5, y: 3.4, w: 4.5, d: 5.1, c1: '#86b56c', c2: '#6e9d55' },
          { x: 3.4, y: 4.0, w: 4.2, d: 4.4, c1: '#95bf73', c2: '#7aa65a' },
        ]
        farmPlots.forEach((fp) => {
          drawPoly(
            [p(fp.x, fp.y, 0.02), p(fp.x + fp.w, fp.y, 0.02), p(fp.x + fp.w, fp.y + fp.d, 0.02), p(fp.x, fp.y + fp.d, 0.02)],
            isDark ? '#284a31' : fp.c1,
            isDark ? '#3a6946' : '#588244',
            0.8,
          )
          // Furrow stripes
          ctx.strokeStyle = isDark ? 'rgba(130,190,120,0.28)' : fp.c2
          ctx.lineWidth = 1.3
          for (let f = 0.5; f < fp.d - 0.2; f += 0.65) {
            const a = p(fp.x + 0.25, fp.y + f, 0.03)
            const b = p(fp.x + fp.w - 0.25, fp.y + f, 0.03)
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        })
      }

      // 4. Restored Community Pond & Drainage
      if (layers.water) {
        const pondPts: { x: number; y: number }[] = []
        const bankPts: { x: number; y: number }[] = []
        for (let i = 0; i < 24; i++) {
          const ang = (i / 24) * Math.PI * 2
          const rx = 2.9 + Math.sin(ang * 2) * 0.28
          const ry = 2.3 + Math.cos(ang * 3) * 0.22
          bankPts.push(p(3.6 + Math.cos(ang) * (rx + 0.35), 0.7 + Math.sin(ang) * (ry + 0.35), 0.025))
          pondPts.push(p(3.6 + Math.cos(ang) * rx, 0.7 + Math.sin(ang) * ry, 0.035))
        }
        drawPoly(bankPts, isDark ? '#3c4d43' : '#d5cfc0', isDark ? '#51695b' : '#b2aa96', 0.8)
        drawPoly(pondPts, isDark ? '#1c638c' : '#3a8ebc', '#1e5b7d', 1)

        // Subtle animated ripples
        ctx.strokeStyle = 'rgba(255,255,255,0.34)'
        ctx.lineWidth = 1.1
        for (let r = 0; r < 2; r++) {
          const phase = (rippleTimeRef.current * 0.65 + r * 0.5) % 1
          const rr = 0.5 + phase * 1.9
          const rPts: { x: number; y: number }[] = []
          for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2
            rPts.push(p(3.6 + Math.cos(ang) * rr, 0.7 + Math.sin(ang) * (rr * 0.78), 0.045))
          }
          ctx.globalAlpha = (1 - phase) * 0.55
          ctx.beginPath()
          ctx.moveTo(rPts[0].x, rPts[0].y)
          rPts.slice(1).forEach((pt) => ctx.lineTo(pt.x, pt.y))
          ctx.closePath()
          ctx.stroke()
          ctx.globalAlpha = 1
        }
      }

      // 5. Roads & Drainage Canals
      if (layers.roads) {
        const roadColor = isDark ? '#333d42' : '#56626a'
        const curbColor = isDark ? '#4d5c63' : '#8d99a0'
        const drawRoadRect = (x1: number, y1: number, x2: number, y2: number) => {
          drawPoly([p(x1, y1, 0.04), p(x2, y1, 0.04), p(x2, y2, 0.04), p(x1, y2, 0.04)], roadColor, curbColor, 0.8)
        }
        // Main east-west boulevard
        drawRoadRect(-9.2, -0.45, 9.2, 0.45)
        // Main north-south avenue
        drawRoadRect(-0.45, -9.2, 0.45, 9.2)
        // Residential loop
        drawRoadRect(-6.8, -4.4, -0.2, -3.7)
        drawRoadRect(-6.8, -4.4, -6.1, 3.6)
        drawRoadRect(-6.8, 3.0, -0.2, 3.6)
        // Center dashed line
        ctx.save()
        ctx.setLineDash([5, 5])
        ctx.strokeStyle = 'rgba(255,255,255,0.48)'
        ctx.lineWidth = 1
        const rA = p(-9.0, 0, 0.05)
        const rB = p(9.0, 0, 0.05)
        ctx.beginPath()
        ctx.moveTo(rA.x, rA.y)
        ctx.lineTo(rB.x, rB.y)
        ctx.stroke()
        const rC = p(0, -9.0, 0.05)
        const rD = p(0, 9.0, 0.05)
        ctx.beginPath()
        ctx.moveTo(rC.x, rC.y)
        ctx.lineTo(rD.x, rD.y)
        ctx.stroke()
        ctx.restore()

        // Covered drainage stripe (blue accent)
        if (scenario !== 'current') {
          ctx.strokeStyle = '#4e9fd1'
          ctx.lineWidth = 1.6
          const dA = p(-6.1, 0.56, 0.05)
          const dB = p(6.2, 0.56, 0.05)
          ctx.beginPath()
          ctx.moveTo(dA.x, dA.y)
          ctx.lineTo(dB.x, dB.y)
          ctx.stroke()
        }
      }

      // 6. Collect Depth-Sorted 3D Drawables (Assets + Trees)
      type Drawable = { depth: number; draw: () => void }
      const drawables: Drawable[] = []
      const hitRegions: { id: string; cx: number; cy: number; r: number }[] = []

      // Trees
      if (layers.environment) {
        TREES.forEach(([tx, ty, ts]) => {
          const base = p(tx, ty, 0)
          drawables.push({
            depth: base.depth,
            draw: () => {
              const shadow = p(tx + 0.35, ty + 0.25, 0.04)
              ctx.beginPath()
              ctx.ellipse(shadow.x, shadow.y, scale * 0.52 * ts, scale * 0.34 * ts * pitch, 0, 0, Math.PI * 2)
              ctx.fillStyle = isDark ? 'rgba(0,0,0,0.35)' : 'rgba(20,50,30,0.18)'
              ctx.fill()

              const trunkTop = p(tx, ty, 0.48 * ts)
              ctx.strokeStyle = '#5c4632'
              ctx.lineWidth = Math.max(1.5, scale * 0.14 * ts)
              ctx.beginPath()
              ctx.moveTo(base.x, base.y)
              ctx.lineTo(trunkTop.x, trunkTop.y)
              ctx.stroke()

              const crown = p(tx, ty, 0.85 * ts)
              ctx.beginPath()
              ctx.arc(crown.x, crown.y, scale * 0.52 * ts, 0, Math.PI * 2)
              ctx.fillStyle = isDark ? '#276a43' : '#2e7d47'
              ctx.fill()

              const crownHi = p(tx - 0.14, ty - 0.14, 1.0 * ts)
              ctx.beginPath()
              ctx.arc(crownHi.x, crownHi.y, scale * 0.32 * ts, 0, Math.PI * 2)
              ctx.fillStyle = isDark ? '#3a8c5c' : '#4a9e60'
              ctx.fill()
            },
          })
        })
      }

      // Assets
      assets.forEach((a) => {
        if (!layers[a.layer]) return
        if (scenario === 'current' && a.isProposed) return
        const mid = p(a.x + a.w / 2, a.y + a.d / 2, a.h / 2)
        const isSel = a.id === selectedId
        const isDiffHighlight = scenario === 'diff' && a.isProposed

        drawables.push({
          depth: mid.depth,
          draw: () => {
            const x1 = a.x
            const y1 = a.y
            const x2 = a.x + a.w
            const y2 = a.y + a.d
            const h = a.h

            // Ground shadow
            drawPoly(
              [p(x1 + 0.25, y1 + 0.25, 0.03), p(x2 + 0.35, y1 + 0.25, 0.03), p(x2 + 0.35, y2 + 0.35, 0.03), p(x1 + 0.25, y2 + 0.35, 0.03)],
              isDark ? 'rgba(0,0,0,0.38)' : 'rgba(15,35,22,0.16)',
            )

            // Palette per kind
            const palette: Record<AssetKind, { top: string; w1: string; w2: string; roof: string }> = {
              house: { top: '#e9e4d8', w1: '#f5f1e8', w2: '#d5cfc2', roof: a.isProposed ? '#1c6343' : '#c06c48' },
              school: { top: '#f6f2e6', w1: '#f8f5ec', w2: '#dcd5c3', roof: '#b58427' },
              health: { top: '#eef6f1', w1: '#f4faf6', w2: '#c9ddd1', roof: '#1d7553' },
              hall: { top: '#f2f0e9', w1: '#faf8f2', w2: '#d5d0c4', roof: '#21547c' },
              solar: { top: '#1c4466', w1: '#1a3852', w2: '#13283b', roof: '#285e8c' },
              market: { top: '#ece7dd', w1: '#f3efe6', w2: '#cec8ba', roof: '#4e7844' },
              waste: { top: '#dde1e3', w1: '#e6eaec', w2: '#c1c8cc', roof: '#576066' },
              recharge: { top: '#2b7ba8', w1: '#355c73', w2: '#254252', roof: '#4ea1cf' },
              storage: { top: '#e4ecef', w1: '#edf3f5', w2: '#c4d2d9', roof: '#235a7d' },
              park: { top: '#5aa665', w1: '#4a8c54', w2: '#3b7042', roof: '#428f4d' },
            }
            const pal = palette[a.kind]
            const stroke = isSel
              ? '#ffaa2b'
              : isDiffHighlight
              ? '#2da66d'
              : isDark
              ? 'rgba(255,255,255,0.18)'
              : 'rgba(17,28,22,0.2)'
            const lw = isSel ? 2.4 : isDiffHighlight ? 1.8 : 0.7

            if (a.kind === 'solar') {
              // Slanted solar rack rows
              const rows = 3
              for (let r = 0; r < rows; r++) {
                const ry = y1 + (r / rows) * a.d + 0.1
                const rd = (a.d / rows) * 0.78
                drawPoly(
                  [p(x1, ry, 0.2), p(x2, ry, 0.2), p(x2, ry + rd, h), p(x1, ry + rd, h)],
                  '#235a82',
                  '#8ec3eb',
                  0.9,
                )
              }
            } else {
              const b = [p(x1, y1, 0), p(x2, y1, 0), p(x2, y2, 0), p(x1, y2, 0)]
              const t = [p(x1, y1, h), p(x2, y1, h), p(x2, y2, h), p(x1, y2, h)]

              const faces = [
                { pts: [b[0], b[1], t[1], t[0]], d: (b[0].depth + b[1].depth) / 2, c: pal.w1 },
                { pts: [b[1], b[2], t[2], t[1]], d: (b[1].depth + b[2].depth) / 2, c: pal.w2 },
                { pts: [b[2], b[3], t[3], t[2]], d: (b[2].depth + b[3].depth) / 2, c: pal.w2 },
                { pts: [b[3], b[0], t[0], t[3]], d: (b[3].depth + b[0].depth) / 2, c: pal.w1 },
              ].sort((f1, f2) => f1.d - f2.d)
              faces.forEach((f) => drawPoly(f.pts, f.c, stroke, lw))

              // Roof cap
              drawPoly(t, isDiffHighlight ? '#238255' : pal.roof, stroke, lw)

              // Solar roof inset panel
              if (a.solarRoof) {
                const padX = a.w * 0.18
                const padY = a.d * 0.22
                drawPoly(
                  [
                    p(x1 + padX, y1 + padY, h + 0.03),
                    p(x2 - padX, y1 + padY, h + 0.03),
                    p(x2 - padX, y2 - padY, h + 0.03),
                    p(x1 + padX, y2 - padY, h + 0.03),
                  ],
                  '#1e4c70',
                  '#82bceb',
                  0.8,
                )
              }
            }

            // Selection glow ring
            if (isSel || isDiffHighlight) {
              ctx.save()
              const ring = p(a.x + a.w / 2, a.y + a.d / 2, a.h + 0.35)
              ctx.fillStyle = isSel ? '#111c16' : '#14452f'
              const label = a.id
              ctx.font = '600 10px "Geist Mono Variable", monospace'
              const tw = ctx.measureText(label).width
              ctx.beginPath()
              ctx.roundRect(ring.x - tw / 2 - 6, ring.y - 10, tw + 12, 18, 9)
              ctx.fill()
              ctx.fillStyle = '#ffffff'
              ctx.textAlign = 'center'
              ctx.textBaseline = 'middle'
              ctx.fillText(label, ring.x, ring.y - 1)
              ctx.restore()
            }

            hitRegions.push({
              id: a.id,
              cx: mid.x,
              cy: mid.y,
              r: Math.max(18, Math.max(a.w, a.d) * scale * 0.56),
            })
          },
        })
      })

      drawables.sort((a, b) => a.depth - b.depth).forEach((d) => d.draw())
      hitRegionsRef.current = hitRegions

      // 7. Measurement overlay
      if (measurePts.length > 0) {
        ctx.save()
        measurePts.forEach((mp, idx) => {
          const sp = p(mp.x, mp.y, 0.08)
          ctx.beginPath()
          ctx.arc(sp.x, sp.y, 6, 0, Math.PI * 2)
          ctx.fillStyle = '#235a7d'
          ctx.fill()
          ctx.strokeStyle = '#ffffff'
          ctx.lineWidth = 2
          ctx.stroke()
          if (idx === 1) {
            const p0 = p(measurePts[0].x, measurePts[0].y, 0.08)
            ctx.setLineDash([5, 4])
            ctx.strokeStyle = '#235a7d'
            ctx.lineWidth = 2
            ctx.beginPath()
            ctx.moveTo(p0.x, p0.y)
            ctx.lineTo(sp.x, sp.y)
            ctx.stroke()
            ctx.setLineDash([])
          }
        })
        ctx.restore()
      }

      if (layers.water) {
        raf = requestAnimationFrame(render)
      }
    }

    raf = requestAnimationFrame(render)
    return () => cancelAnimationFrame(raf)
  }, [assets, layers, pitch, projectPoint, scenario, selectedId, tool, viewMode, yaw, zoom, measurePts])

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    setAutoRotate(false)
    dragRef.current = { active: true, moved: false, lastX: e.clientX, lastY: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.lastX
    const dy = e.clientY - dragRef.current.lastY
    if (Math.hypot(dx, dy) > 4) dragRef.current.moved = true
    dragRef.current.lastX = e.clientX
    dragRef.current.lastY = e.clientY
    if (tool === 'select') {
      setYaw((y) => y + dx * 0.008)
      setPitch((pt) => Math.max(0.28, Math.min(0.95, pt + dy * 0.004)))
    }
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const wasDrag = dragRef.current.moved
    dragRef.current.active = false
    if (wasDrag) return

    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const sx = e.clientX - rect.left
    const sy = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height * 0.53
    const scale = Math.min(rect.width, rect.height) * 0.044 * zoom
    const world = screenToWorld(sx, sy, cx, cy, scale)

    if (tool === 'measure') {
      setMeasurePts((prev) => (prev.length >= 2 ? [world] : [...prev, world]))
      return
    }

    if (tool === 'add') {
      if (!canEdit) return
      const tpl = NEW_BUILDING_TEMPLATES[addKind]
      const newAsset: VillageAsset = {
        id: `NEW-${Math.floor(10 + Math.random() * 89)}`,
        name: `Proposed ${tpl.label}`,
        kind: addKind,
        layer: tpl.layer,
        x: Math.round((world.x - tpl.w / 2) * 2) / 2,
        y: Math.round((world.y - tpl.d / 2) * 2) / 2,
        w: tpl.w,
        d: tpl.d,
        h: tpl.h,
        status: 'Proposed Concept',
        estimatedCost: tpl.cost,
        isProposed: true,
        solarRoof: tpl.solarRoof,
        notes: 'Added in 3D Planning Studio (concept only — requires survey & approval).',
      }
      setAssets((prev) => [...prev, newAsset])
      setSelectedId(newAsset.id)
      setTool('select')
      onAudit(`Placed concept asset "${newAsset.name}" in 3D Village Masterplan`)
      return
    }

    if (tool === 'move' && selectedId) {
      if (!canEdit) return
      setAssets((prev) =>
        prev.map((a) =>
          a.id === selectedId
            ? {
                ...a,
                x: Math.round((world.x - a.w / 2) * 2) / 2,
                y: Math.round((world.y - a.d / 2) * 2) / 2,
              }
            : a,
        ),
      )
      setTool('select')
      onAudit(`Repositioned asset ${selectedId} in 3D Village Masterplan`)
      return
    }

    // Select nearest hit region
    let closest: { id: string; dist: number } | null = null
    for (const h of hitRegionsRef.current) {
      const dist = Math.hypot(sx - h.cx, sy - h.cy)
      if (dist <= h.r && (!closest || dist < closest.dist)) {
        closest = { id: h.id, dist }
      }
    }
    if (closest) setSelectedId(closest.id)
  }

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault()
    setZoom((z) => Math.max(0.65, Math.min(1.85, z - e.deltaY * 0.0008)))
  }

  const handleExportPng = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    link.download = 'vsip-village-masterplan-concept.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
    onAudit('Exported conceptual 3D Village Masterplan PNG snapshot')
  }

  const handleExportJson = () => {
    const payload = {
      platform: 'VSIP Society',
      disclaimer: 'Conceptual planning model only — not a surveyed cadastral map or construction drawing.',
      scenario,
      totalProposedEstimatedINR: totalProposedCost,
      assets,
      exportedAt: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = 'vsip-village-plan-report.json'
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
    onAudit('Exported JSON planning report from 3D Village Studio')
  }

  const deleteSelected = () => {
    if (!selectedAsset || !selectedAsset.isProposed || !canEdit) return
    setAssets((prev) => prev.filter((a) => a.id !== selectedAsset.id))
    onAudit(`Removed proposed asset "${selectedAsset.name}" from 3D plan`)
    setSelectedId(null)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <div className="section-eyebrow">
            <Icon name="cube" size={14} /> Interactive GIS &amp; 3D Planning Studio
          </div>
          <h1 className="section-title">3D Village Masterplan Model</h1>
          <p className="section-desc">
            Rotate, tilt, zoom, toggle 11 infrastructure layers, compare current vs proposed scenarios, measure distances, and place conceptual facilities.
          </p>
        </div>
        <div className="tabs-row">
          <button
            type="button"
            className={`tab-pill ${viewMode === 'interactive' ? 'active' : ''}`}
            onClick={() => setViewMode('interactive')}
          >
            Interactive 3D Studio
          </button>
          <button
            type="button"
            className={`tab-pill ${viewMode === 'concept' ? 'active' : ''}`}
            onClick={() => setViewMode('concept')}
          >
            Architectural Concept Render
          </button>
        </div>
      </div>

      <div className="callout callout-warn">
        <Icon name="warn" size={18} />
        <div>
          <strong>Conceptual Model Only — Not Survey-Approved:</strong> This 3D studio uses a schematic pilot grid (1 grid unit ≈ 20 m). Before engineering or construction decisions, load verified cadastral boundaries, elevation DEMs, and Gram Sabha approvals.
        </div>
      </div>

      {viewMode === 'concept' ? (
        <div className="card" style={{ display: 'grid', gap: 16 }}>
          <img
            src="/images/masterplan-3d.jpg"
            alt="Isometric 3D architectural model concept render of a modern smart Indian village"
            style={{ width: '100%', borderRadius: 16, border: '1px solid var(--border)' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <div>
              <strong>Smart Village Architectural Diorama Concept</strong>
              <p className="field-hint" style={{ margin: '4px 0 0' }}>
                Illustrates zoning concept: solar-roofed housing cluster, restored pond, primary school &amp; health centre, microgrid array, paved drainage roads, and irrigated farms.
              </p>
            </div>
            <button type="button" className="btn btn-primary" onClick={() => setViewMode('interactive')}>
              Return to Interactive 3D Studio
            </button>
          </div>
        </div>
      ) : (
        <div className="studio-shell">
          {/* Viewport */}
          <div className="studio-viewport">
            <div className="mac-chrome-bar" aria-hidden="true">
              <span className="mac-chrome-left">
                <span className="mac-dots">
                  <span className="mac-dot mac-dot-close" />
                  <span className="mac-dot mac-dot-min" />
                  <span className="mac-dot mac-dot-max" />
                </span>
                <span className="mac-title">vsip-3d-twin — {scenario.toUpperCase()} VIEW</span>
              </span>
              <span className="mac-status">Zoom {Math.round(zoom * 100)}%</span>
            </div>

            <div className="studio-stage-inner">
              <canvas
                ref={canvasRef}
                className={`studio-canvas ${tool !== 'select' ? 'tool-mode' : ''}`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onWheel={handleWheel}
                aria-label="Interactive 3D village masterplan canvas. Drag to rotate, scroll to zoom."
              />

              {/* Top HUD */}
              <div className="studio-hud-top">
                <div className="studio-hud-group" role="group" aria-label="Scenario switcher">
                  {(
                    [
                      ['current', 'Current'],
                      ['proposed', 'Proposed'],
                      ['diff', 'Highlights'],
                    ] as const
                  ).map(([k, lbl]) => (
                    <button
                      key={k}
                      type="button"
                      className={`btn btn-sm ${scenario === k ? 'btn-primary' : 'btn-ghost'}`}
                      style={{ minHeight: 30 }}
                      onClick={() => setScenario(k)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <div className="studio-hud-group" role="group" aria-label="Camera controls">
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    style={{ minHeight: 30, paddingInline: 9 }}
                    title="Aerial view"
                    onClick={() => setPitch(0.84)}
                  >
                    Aerial
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    style={{ minHeight: 30, paddingInline: 9 }}
                    title="Street-level low view"
                    onClick={() => setPitch(0.32)}
                  >
                    Eye-Level
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${autoRotate ? 'btn-primary' : 'btn-ghost'}`}
                    style={{ minHeight: 30, paddingInline: 8 }}
                    title="Toggle auto-rotate"
                    onClick={() => setAutoRotate((v) => !v)}
                    aria-label="Auto rotate"
                  >
                    <Icon name="rotate" size={14} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    style={{ minHeight: 30, paddingInline: 8 }}
                    onClick={() => setZoom((z) => Math.min(1.85, z + 0.15))}
                    aria-label="Zoom in"
                  >
                    <Icon name="zoomIn" size={14} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    style={{ minHeight: 30, paddingInline: 8 }}
                    onClick={() => setZoom((z) => Math.max(0.65, z - 0.15))}
                    aria-label="Zoom out"
                  >
                    <Icon name="zoomOut" size={14} />
                  </button>
                </div>
              </div>

              {/* Bottom HUD */}
              <div className="studio-hud-bottom">
                <div className="studio-status-pill">
                  <span className="mono">
                    {tool === 'add'
                      ? `Click ground to place ${NEW_BUILDING_TEMPLATES[addKind].label}`
                      : tool === 'move'
                      ? `Click ground to move ${selectedId ?? ''}`
                      : tool === 'measure'
                      ? measuredStats
                        ? `Distance: ${measuredStats.dist} m · Box Area: ${measuredStats.area.toLocaleString('en-IN')} m²`
                        : 'Click two points to measure'
                      : `Drag to rotate · Scroll to zoom · Proposed Est: ${formatINR(totalProposedCost)}`}
                  </span>
                </div>
                <div className="studio-hud-group">
                  <ActionButton
                    variant="ghost"
                    size="sm"
                    successLabel="Saved"
                    style={{ minHeight: 30 }}
                    onAction={handleExportPng}
                  >
                    <Icon name="download" size={14} /> PNG
                  </ActionButton>
                  <ActionButton
                    variant="ghost"
                    size="sm"
                    successLabel="Saved"
                    style={{ minHeight: 30 }}
                    onAction={handleExportJson}
                  >
                    <Icon name="download" size={14} /> JSON
                  </ActionButton>
                </div>
              </div>
            </div>
          </div>

          {/* Right Inspector & Tools Panel */}
          <aside className="card card-tight" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Planning Tools */}
            <div>
              <div className="field-label" style={{ marginBottom: 8 }}>
                <span>Planning Tools</span>
                {!canEdit && <span className="badge badge-estimated">Read-only Role</span>}
              </div>
              <div className="tabs-row">
                <button
                  type="button"
                  className={`tab-pill ${tool === 'select' ? 'active' : ''}`}
                  onClick={() => setTool('select')}
                >
                  Inspect
                </button>
                <button
                  type="button"
                  className={`tab-pill ${tool === 'measure' ? 'active' : ''}`}
                  onClick={() => {
                    setTool('measure')
                    setMeasurePts([])
                  }}
                >
                  <Icon name="ruler" size={14} /> Measure
                </button>
                <button
                  type="button"
                  className={`tab-pill ${tool === 'add' ? 'active' : ''}`}
                  disabled={!canEdit}
                  style={{ opacity: canEdit ? 1 : 0.5 }}
                  onClick={() => setTool('add')}
                >
                  <Icon name="plus" size={14} /> Add
                </button>
                <button
                  type="button"
                  className={`tab-pill ${tool === 'move' ? 'active' : ''}`}
                  disabled={!canEdit || !selectedId}
                  style={{ opacity: canEdit && selectedId ? 1 : 0.5 }}
                  onClick={() => setTool('move')}
                >
                  <Icon name="move" size={14} /> Move
                </button>
              </div>

              {tool === 'add' && canEdit && (
                <div style={{ marginTop: 10 }}>
                  <label className="field-hint" htmlFor="add-kind-select">
                    Select building / asset to place:
                  </label>
                  <select
                    id="add-kind-select"
                    className="select"
                    style={{ marginTop: 4 }}
                    value={addKind}
                    onChange={(e) => setAddKind(e.target.value as keyof typeof NEW_BUILDING_TEMPLATES)}
                  >
                    {Object.entries(NEW_BUILDING_TEMPLATES).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.label} (Est. {formatINR(v.cost)})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Selected Asset Inspector */}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
              <div className="field-label" style={{ marginBottom: 8 }}>
                <span>Selected Plot / Asset</span>
              </div>
              {selectedAsset ? (
                <div className="card-alt" style={{ padding: 12, borderRadius: 12, border: '1px solid var(--border)', display: 'grid', gap: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <strong style={{ fontSize: '0.9rem' }}>{selectedAsset.name}</strong>
                    <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                      {selectedAsset.id}
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    <span className={`badge ${STATUS_BADGE_MAP[selectedAsset.status]}`}>
                      {selectedAsset.status}
                    </span>
                    {selectedAsset.solarRoof && (
                      <span className="badge badge-approved">Solar Rooftop</span>
                    )}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: '0.78rem' }}>
                    <div>
                      <div className="field-hint">Approx Footprint</div>
                      <strong className="tabular">
                        {Math.round(selectedAsset.w * 20)} × {Math.round(selectedAsset.d * 20)} m
                      </strong>
                    </div>
                    <div>
                      <div className="field-hint">Est. Budget</div>
                      <strong className="tabular">
                        {selectedAsset.estimatedCost > 0 ? formatINR(selectedAsset.estimatedCost) : 'Existing'}
                      </strong>
                    </div>
                  </div>
                  <p className="field-hint" style={{ margin: 0 }}>
                    {selectedAsset.notes}
                  </p>
                  {selectedAsset.isProposed && canEdit && (
                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      style={{ justifySelf: 'start', color: 'var(--status-alert-ink)' }}
                      onClick={deleteSelected}
                    >
                      <Icon name="trash" size={14} /> Remove Proposed Asset
                    </button>
                  )}
                </div>
              ) : (
                <p className="field-hint" style={{ margin: 0 }}>
                  Click any house, school, clinic, pond asset, or solar array on the 3D map to inspect details.
                </p>
              )}
            </div>

            {/* GIS Layers */}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
              <div className="field-label" style={{ marginBottom: 8 }}>
                <span>GIS Map Layers ({Object.values(layers).filter(Boolean).length}/{LAYER_META.length})</span>
              </div>
              <div className="layer-grid">
                {LAYER_META.map((l) => (
                  <button
                    key={l.key}
                    type="button"
                    className={`layer-toggle ${layers[l.key] ? 'on' : ''}`}
                    onClick={() => setLayers((prev) => ({ ...prev, [l.key]: !prev[l.key] }))}
                  >
                    <span className="layer-dot" style={{ background: l.color }} />
                    <span>{l.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
