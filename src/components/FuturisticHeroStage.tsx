import React, { useEffect, useState } from 'react'
import { ArrowUpRight, Check, ChevronRight, ShoppingBag, X } from 'lucide-react'
import { ImageRevealBackground } from './ImageRevealBackground'
import type { PageId } from './HeroOverview'

type DrawerKind = 'shop' | 'collections' | 'journal' | 'cart' | null

interface VillagePackItem {
  id: string
  tag: string
  title: string
  estimateLabel: string
  targetPage: PageId
}

const VILLAGE_CATALOG_PACKS: VillagePackItem[] = [
  {
    id: 'pack-overcoat',
    tag: '80-HOME BLUEPRINT',
    title: 'ITALIAN-INDIAN VILLA CLUSTER',
    estimateLabel: '₹4.80L / HOME EST.',
    targetPage: 'studio3d',
  },
  {
    id: 'pack-solar',
    tag: 'CLEAN ENERGY DROP',
    title: '45 kWp SOLAR + BIOGAS GRID',
    estimateLabel: '₹32.0L EST.',
    targetPage: 'development',
  },
  {
    id: 'pack-school',
    tag: 'SMART EDUCATION',
    title: 'AI LAB, STEM & DIGITAL SCHOOL',
    estimateLabel: '₹44.0L EST.',
    targetPage: 'programs',
  },
  {
    id: 'pack-blackmatrix',
    tag: 'SIP & LITERACY',
    title: 'BLACK MATRIX SIP INVESTMENT LAB',
    estimateLabel: '₹1,000 / MO MODEL',
    targetPage: 'blackmatrix',
  },
]

const ARCHIVE_COLLECTIONS = [
  {
    code: 'SERIES 01 — SYNTHETIC INFRASTRUCTURE',
    desc: 'Weather-resilient solar microgrids, covered drainage channels & rainwater aquifers with minimalist 3D geometry.',
    page: 'studio3d' as PageId,
  },
  {
    code: 'SERIES 02 — KINETIC EDUCATION & HEALTH',
    desc: 'Smart schools, AI computer labs, primary clinic wings & sports complexes built for daily village vitality.',
    page: 'programs' as PageId,
  },
  {
    code: 'SERIES 03 — MONOCHROME GOVERNANCE',
    desc: 'Transparent 2025 Koya Constitution charters, Article 12 voting & audited community budgets.',
    page: 'constitution' as PageId,
  },
]

const JOURNAL_DISPATCHES = [
  {
    date: 'AUG 2026',
    title: 'THE ARCHITECTURE OF NEXT-GEN SMART VILLAGES',
    read: '4 MIN READ',
    page: 'development' as PageId,
  },
  {
    date: 'JUL 2026',
    title: 'CIRCULAR WATER, BIOGAS & SOLAR MICROGRIDS',
    read: '6 MIN READ',
    page: 'studio3d' as PageId,
  },
  {
    date: 'JUN 2026',
    title: 'MINIMALISM & TRANSPARENCY IN GRAM SABHA GOVERNANCE',
    read: '3 MIN READ',
    page: 'constitution' as PageId,
  },
]

function CornerBracket({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) {
  const path =
    pos === 'tl'
      ? 'M0 11.5V0.5H11.5'
      : pos === 'tr'
        ? 'M0.5 0.5H11.5V11.5'
        : pos === 'bl'
          ? 'M0 0.5V11.5H11.5'
          : 'M0.5 11.5H11.5V0.5'
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      className={`fv-corner fv-corner-${pos}`}
      aria-hidden="true"
    >
      <path d={path} stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function CheckerboardMatrix() {
  const rows = [0, 1, 2, 3]
  const cols = [0, 1, 2, 3, 4, 5, 6]
  return (
    <svg
      viewBox="0 0 36 18"
      className="fv-checker-svg"
      aria-hidden="true"
    >
      {rows.map((r) =>
        cols.map((c) => {
          const x = c * 4.9 + (r % 2 === 1 ? 2.25 : 0)
          const y = r * 4.4
          if (x + 3.8 > 35.8) return null
          return (
            <rect
              key={`${r}-${c}`}
              x={x}
              y={y}
              width="3.8"
              height="3.8"
              fill="currentColor"
            />
          )
        }),
      )}
    </svg>
  )
}

function WireframeGlobe() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="fv-globe-svg"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.2" />
      <line x1="4" y1="32" x2="60" y2="32" stroke="currentColor" strokeWidth="1.2" />
      <line x1="32" y1="4" x2="32" y2="60" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="32" cy="32" rx="28" ry="11" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="32" cy="32" rx="28" ry="20" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="32" cy="32" rx="11" ry="28" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="32" cy="32" rx="20" ry="28" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

interface FuturisticHeroStageProps {
  onNavigate: (page: PageId) => void
  onOpenNightToDay?: () => void
}

export function FuturisticHeroStage({ onNavigate }: FuturisticHeroStageProps) {
  const [drawer, setDrawer] = useState<DrawerKind>(null)
  const [bag, setBag] = useState<VillagePackItem[]>([])
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3000)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawer(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const addToBag = (item: VillagePackItem) => {
    setBag((prev) => (prev.some((x) => x.id === item.id) ? prev : [...prev, item]))
    setToast(`Added "${item.title}" to your plan bag.`)
  }

  const removeFromBag = (id: string) => {
    setBag((prev) => prev.filter((x) => x.id !== id))
  }

  const handleCheckout = () => {
    setBag([])
    setDrawer(null)
    setToast('Plan dossier queued for review!')
  }

  return (
    <section
      className="fv-stage-root font-jakarta"
      aria-label="Future Forward Villages Showcase"
    >
      {/* Desktop Interactive Dual-Image Canvas Spotlight + Parallax Grid (z-0, pointer-events-none) */}
      <ImageRevealBackground
        baseImageUrl="/images/village-hero.jpg"
        revealImageUrl="/images/masterplan-3d.jpg"
      />

      {/* Minimal Header (z-20) */}
      <header className="fv-header">
        <button
          type="button"
          className="fv-logo-btn font-orbitron"
          onClick={() => setDrawer(null)}
          aria-label="VSIP Village SIP Home"
        >
          <span>VSIP</span>
          <span className="fv-logo-deg" aria-hidden="true">˚</span>
        </button>

        <nav className="fv-nav" aria-label="Minimal quick drawers">
          <button type="button" className="fv-nav-link" onClick={() => setDrawer('shop')}>
            MODULES
          </button>
          <button type="button" className="fv-nav-link" onClick={() => setDrawer('collections')}>
            COLLECTIONS
          </button>
          <button type="button" className="fv-nav-link" onClick={() => setDrawer('journal')}>
            JOURNAL
          </button>
          <span className="fv-nav-divider" aria-hidden="true">|</span>
          <button
            type="button"
            className="fv-bag-btn"
            aria-label={`Open plan bag (${bag.length} items)`}
            onClick={() => setDrawer('cart')}
          >
            <ShoppingBag strokeWidth={1.5} className="fv-bag-icon" />
            {bag.length > 0 && <span className="fv-bag-count">{bag.length}</span>}
          </button>
        </nav>
      </header>

      {/* Main Single-Viewport Hero Composition (z-10) */}
      <div className="fv-hero-main">
        {/* Left Framed Headline & CTA */}
        <div className="fv-left-block">
          <div className="fv-bracket-row">
            <CornerBracket pos="tl" />
          </div>

          <h1 className="fv-headline font-orbitron">
            <span>FUTURE</span>
            <span>FORWARD</span>
            <span className="fv-headline-last">
              VILLAGES <CheckerboardMatrix />
            </span>
          </h1>

          <div className="fv-bracket-row fv-bracket-bottom">
            <CornerBracket pos="bl" />
          </div>

          <div className="fv-cta-wrap">
            <button
              type="button"
              className="fv-cta-btn"
              onClick={() => setDrawer('shop')}
            >
              <span>EXPLORE SIP</span>
              <ArrowUpRight className="fv-cta-arrow" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              className="fv-cta-secondary"
              onClick={() => onNavigate('studio3d')}
            >
              OPEN 80-HOUSE 3D <ArrowUpRight size={14} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Right Lower Framed Wireframe Globe Block (no filled background) */}
        <div className="fv-feature-frame">
          <CornerBracket pos="tl" />
          <CornerBracket pos="tr" />
          <CornerBracket pos="bl" />
          <CornerBracket pos="br" />
          <WireframeGlobe />
          <div className="fv-feature-tagline">
            <span>BEYOND TRENDS.</span>
            <span>BUILT FOR TOMORROW.</span>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Static Fallback Frame (below lg only) */}
      <div className="fv-mobile-static-wrap">
        <img
          src="/images/village-hero.jpg"
          alt="Smart Indian village aerial daylight masterplan concept"
          className="fv-mobile-static-img"
        />
      </div>

      {/* Right-Side Slide-Over Drawer + Backdrop */}
      {drawer && (
        <div
          className="fv-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Workspace Side Drawer"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawer(null)
          }}
        >
          <aside className="fv-drawer-panel">
            <div className="fv-drawer-head">
              <h2 className="fv-drawer-title font-orbitron">
                {drawer === 'shop'
                  ? 'Catalog'
                  : drawer === 'collections'
                    ? 'Archive 2026'
                    : drawer === 'journal'
                      ? 'Editorial'
                      : 'Plan Bag'}
              </h2>
              <button
                type="button"
                className="fv-drawer-close"
                aria-label="Close drawer"
                onClick={() => setDrawer(null)}
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="fv-drawer-sub">
              {drawer === 'shop'
                ? 'Featured Village Modules'
                : drawer === 'collections'
                  ? 'Masterplan Series'
                  : drawer === 'journal'
                    ? 'Latest Dispatches'
                    : `${bag.length} ${bag.length === 1 ? 'Module' : 'Modules'} Selected`}
            </div>

            <div className="fv-drawer-body">
              {drawer === 'shop' &&
                VILLAGE_CATALOG_PACKS.map((item) => (
                  <div key={item.id} className="fv-drawer-row">
                    <div className="fv-drawer-row-info">
                      <span className="fv-drawer-tag">{item.tag}</span>
                      <button
                        type="button"
                        className="fv-drawer-link-title"
                        onClick={() => {
                          setDrawer(null)
                          onNavigate(item.targetPage)
                        }}
                      >
                        {item.title}
                      </button>
                      <span className="fv-drawer-price">{item.estimateLabel}</span>
                    </div>
                    <button
                      type="button"
                      className="fv-drawer-add"
                      onClick={() => addToBag(item)}
                    >
                      ADD
                    </button>
                  </div>
                ))}

              {drawer === 'collections' &&
                ARCHIVE_COLLECTIONS.map((col) => (
                  <button
                    key={col.code}
                    type="button"
                    className="fv-drawer-col"
                    onClick={() => {
                      setDrawer(null)
                      onNavigate(col.page)
                    }}
                  >
                    <strong className="font-orbitron">{col.code}</strong>
                    <p>{col.desc}</p>
                  </button>
                ))}

              {drawer === 'journal' &&
                JOURNAL_DISPATCHES.map((j) => (
                  <button
                    key={j.title}
                    type="button"
                    className="fv-drawer-col"
                    onClick={() => {
                      setDrawer(null)
                      onNavigate(j.page)
                    }}
                  >
                    <span className="fv-drawer-tag">{j.date} · {j.read}</span>
                    <strong>{j.title}</strong>
                  </button>
                ))}

              {drawer === 'cart' &&
                (bag.length === 0 ? (
                  <div className="fv-drawer-empty">
                    <ShoppingBag size={30} strokeWidth={1.3} />
                    <p>Your village plan bag is empty.</p>
                  </div>
                ) : (
                  bag.map((item) => (
                    <div key={item.id} className="fv-drawer-row">
                      <div className="fv-drawer-row-info">
                        <span className="fv-drawer-tag">{item.tag}</span>
                        <strong>{item.title}</strong>
                        <span className="fv-drawer-price">{item.estimateLabel}</span>
                      </div>
                      <button
                        type="button"
                        className="fv-drawer-remove"
                        onClick={() => removeFromBag(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  ))
                ))}
            </div>

            <div className="fv-drawer-foot">
              {drawer === 'cart' && bag.length > 0 ? (
                <button
                  type="button"
                  className="fv-drawer-checkout"
                  onClick={handleCheckout}
                >
                  <span>EXPORT PLAN DOSSIER</span>
                  <ChevronRight size={16} />
                </button>
              ) : (
                <div className="fv-drawer-copyright">
                  VSIP © 2026 — FUTURE FORWARD VILLAGES
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Top-Right Black Toast Notification */}
      {toast && (
        <div className="fv-toast" role="status">
          <Check size={16} className="fv-toast-check" />
          <span>{toast}</span>
        </div>
      )}
    </section>
  )
}
