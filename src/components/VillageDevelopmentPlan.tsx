import React, { useMemo, useState } from 'react'
import { Icon } from './Icons'
import { AnimatedNumber, NumberCurrency } from './NumberUI'
import { formatINR, formatINRCompact } from '../data/villageData'
import {
  BUDGET_LINE_ITEMS,
  DEVELOPMENT_16_SECTIONS,
} from '../data/villageSipMasterData'

interface VillageDevelopmentPlanProps {
  onOpen3D?: () => void
  onOpenBlackMatrix?: () => void
}

export function VillageDevelopmentPlan({
  onOpen3D,
  onOpenBlackMatrix,
}: VillageDevelopmentPlanProps) {
  const [selectedSection, setSelectedSection] = useState('01')
  const [houseCount, setHouseCount] = useState(80)
  const [houseSqFt, setHouseSqFt] = useState(850)
  const [materialTier, setMaterialTier] = useState<'standard' | 'eco' | 'villa'>('villa')
  const [contingencyPct, setContingencyPct] = useState(10)
  const [omPct, setOmPct] = useState(5)
  const [enabledIds, setEnabledIds] = useState<string[]>(() =>
    BUDGET_LINE_ITEMS.map((b) => b.id),
  )

  const toggleLine = (id: string) => {
    setEnabledIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  const tierFactor = materialTier === 'standard' ? 0.88 : materialTier === 'eco' ? 1.0 : 1.15
  const areaFactor = houseSqFt / 850

  const budgetRows = useMemo(() => {
    return BUDGET_LINE_ITEMS.map((item) => {
      const enabled = enabledIds.includes(item.id)
      let amount = 0
      if (enabled) {
        if (item.isHouseDependent) {
          amount = Math.round(item.baseCostPerUnitINR * areaFactor * tierFactor * houseCount)
        } else {
          amount = Math.round(item.baseCostPerUnitINR * (materialTier === 'villa' ? 1.05 : 1.0))
        }
      }
      return { ...item, enabled, amount }
    })
  }, [enabledIds, houseCount, areaFactor, tierFactor, materialTier])

  const subtotal = useMemo(
    () => budgetRows.reduce((s, r) => s + r.amount, 0),
    [budgetRows],
  )
  const contingency = Math.round((subtotal * contingencyPct) / 100)
  const grandTotal = subtotal + contingency
  const annualOM = Math.round((grandTotal * omPct) / 100)
  const maxBar = Math.max(1, ...budgetRows.map((r) => r.amount))

  const activeSec =
    DEVELOPMENT_16_SECTIONS.find((s) => s.num === selectedSection) ||
    DEVELOPMENT_16_SECTIONS[0]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
      {/* Hero Banner */}
      <section className="card devp-hero" aria-label="Village Development Presentation">
        <div className="mac-chrome-bar is-inset" aria-hidden="true">
          <span className="mac-chrome-left">
            <span className="mac-dots">
              <span className="mac-dot mac-dot-close" />
              <span className="mac-dot mac-dot-min" />
              <span className="mac-dot mac-dot-max" />
            </span>
            <span className="mac-title">module.02 / village-development-presentation</span>
          </span>
          <span className="mac-status">16 Sections · Parametric Budget</span>
        </div>

        <div className="section-eyebrow">
          <Icon name="landmark" size={14} /> MODULE 02 · ONE-PAGE INTERACTIVE PROJECT PRESENTATION
        </div>
        <h1 className="section-title" style={{ marginBottom: 6 }}>
          THE FUTURE OF INDIAN VILLAGES – A SMART, SUSTAINABLE DEVELOPMENT MODEL
        </h1>
        <p className="section-desc" style={{ maxWidth: '76ch' }}>
          Explore all 16 structural pillars—from architectural housing and water sanitation to governance,
          risk mitigation, Black Matrix blended funding, and an adjustable 80-house Odisha cost estimator.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
          {onOpen3D && (
            <button type="button" className="btn btn-sm btn-cta" onClick={onOpen3D}>
              <Icon name="cube" size={14} /> Open 80-House 3D Masterplan
            </button>
          )}
          {onOpenBlackMatrix && (
            <button type="button" className="btn btn-sm btn-secondary" onClick={onOpenBlackMatrix}>
              <Icon name="chart" size={14} /> View Black Matrix Finance Lab
            </button>
          )}
        </div>
      </section>

      {/* 16-Section Interactive Navigator & Spotlight */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="section-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="section-eyebrow">Interactive Architecture &amp; Impact Dossier</div>
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>16 Development Presentation Sections</h2>
          </div>
          <span className="badge badge-approved">Selected: {activeSec.num} · {activeSec.tag}</span>
        </div>

        <div className="devp-pill-grid" role="tablist" aria-label="16 development sections">
          {DEVELOPMENT_16_SECTIONS.map((sec) => (
            <button
              key={sec.num}
              type="button"
              role="tab"
              aria-selected={sec.num === selectedSection}
              className={`devp-sec-pill ${sec.num === selectedSection ? 'active' : ''}`}
              onClick={() => setSelectedSection(sec.num)}
            >
              <span className="mono">{sec.num}</span>
              <span>{sec.title}</span>
            </button>
          ))}
        </div>

        {/* Focused Before-vs-After Infographic Panel */}
        <article className="devp-spotlight">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div>
              <span className="badge badge-estimated">Section {activeSec.num} · {activeSec.tag}</span>
              <h3 style={{ margin: '6px 0 4px', fontSize: '1.22rem' }}>{activeSec.title}</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {activeSec.keyMetrics.map((m) => (
                <span key={m} className="badge badge-verified">{m}</span>
              ))}
            </div>
          </div>
          <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
            {activeSec.summary}
          </p>
          <div className="grid-2" style={{ marginTop: 6 }}>
            <div className="devp-compare-box is-before">
              <strong style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Before Intervention
              </strong>
              <p style={{ margin: '4px 0 0', fontSize: '0.84rem' }}>{activeSec.before}</p>
            </div>
            <div className="devp-compare-box is-after">
              <strong style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                After Smart Village Transformation
              </strong>
              <p style={{ margin: '4px 0 0', fontSize: '0.84rem' }}>{activeSec.after}</p>
            </div>
          </div>
        </article>
      </section>

      {/* BLACK MATRIX – MODERN VILLAGE INVESTMENT PLAN (Section 6 Special Distinction) */}
      <section className="card devp-funding-card" aria-label="Black Matrix Modern Village Investment Plan">
        <div className="section-eyebrow">Blended Capital &amp; Governance Transparency</div>
        <h2 style={{ margin: '0 0 8px', fontSize: '1.22rem' }}>
          BLACK MATRIX – MODERN VILLAGE INVESTMENT PLAN
        </h2>
        <div className="callout callout-warn" style={{ marginBottom: 14 }}>
          <Icon name="warn" size={18} />
          <div>
            <strong>Strict Legal &amp; Funding Distinction:</strong> Public village infrastructure does{' '}
            <strong>not guarantee financial returns</strong> to donors or citizens, nor does this conceptual proposal
            imply formal government sanction until verified by statutory Gram Sabha &amp; district approvals.
          </div>
        </div>

        <div className="grid-4">
          {[
            {
              title: '1. Government Programmes',
              badge: 'Statutory Convergence',
              desc: 'Converge PMAY-G housing, Jal Jeevan Mission piped water, MGNREGA bunds/roads, and PM-KUSUM solar pumps through official portals.',
            },
            {
              title: '2. Grants & CSR Capital',
              badge: 'Non-Repayable Grants',
              desc: 'Direct CSR endowments for the Smart School AI lab, clinic equipment, biogas plant & pond restoration via registered trusts.',
            },
            {
              title: '3. Institutional / Livelihood Credit',
              badge: 'SHG & FPO Only',
              desc: 'Regulated bank/NABARD credit strictly for revenue-generating SHG enterprises, dairy, and cold-storage cooperatives—never public roads.',
            },
            {
              title: '4. Voluntary Community Pool',
              badge: 'Audited Local Share',
              desc: 'Optional household stewardship deposits held in dual-signatory registered society accounts solely for maintenance & shared assets.',
            },
          ].map((stream) => (
            <div key={stream.title} className="kpi-card">
              <span className="badge badge-approved" style={{ alignSelf: 'flex-start' }}>{stream.badge}</span>
              <strong style={{ fontSize: '0.92rem' }}>{stream.title}</strong>
              <p className="field-hint" style={{ margin: 0, lineHeight: 1.5 }}>{stream.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DYNAMIC 80-HOUSE & 13-ITEM PROJECT BUDGET ENGINE (Section 16) */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="section-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="section-eyebrow">Preliminary Odisha-Benchmark Cost Assumptions</div>
            <h2 style={{ margin: 0, fontSize: '1.22rem' }}>
              Dynamic Project Budget &amp; Cost Estimation Engine
            </h2>
          </div>
          <span className="badge badge-estimated">Adjustable · Indicative Only</span>
        </div>

        <div className="grid-split">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <label className="consti-slider-row">
              <span>Residential Houses Quantity: <strong><AnimatedNumber value={houseCount} /> homes</strong></span>
              <input type="range" min={20} max={120} step={5} value={houseCount} onChange={(e) => setHouseCount(Number(e.target.value))} />
            </label>

            <label className="consti-slider-row">
              <span>Average Villa House Area: <strong>{houseSqFt} sq.ft</strong></span>
              <input type="range" min={600} max={1400} step={50} value={houseSqFt} onChange={(e) => setHouseSqFt(Number(e.target.value))} />
            </label>

            <div>
              <span className="field-hint" style={{ display: 'block', marginBottom: 6 }}>Material &amp; Finish Specification:</span>
              <div className="tabs-row">
                {(
                  [
                    ['standard', 'Standard Masonry (-12%)'],
                    ['eco', 'Eco-Earth + Solar (Base)'],
                    ['villa', 'Italian-Indian Villa (+15%)'],
                  ] as const
                ).map(([id, lbl]) => (
                  <button
                    key={id}
                    type="button"
                    className={`tab-pill ${materialTier === id ? 'active' : ''}`}
                    onClick={() => setMaterialTier(id)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-2">
              <label className="consti-slider-row">
                <span>Contingency Reserve: <strong>{contingencyPct}%</strong></span>
                <input type="range" min={5} max={20} step={1} value={contingencyPct} onChange={(e) => setContingencyPct(Number(e.target.value))} />
              </label>
              <label className="consti-slider-row">
                <span>Annual O&amp;M Expense Rate: <strong>{omPct}%/yr</strong></span>
                <input type="range" min={2} max={10} step={1} value={omPct} onChange={(e) => setOmPct(Number(e.target.value))} />
              </label>
            </div>
          </div>

          <div className="grid-2" style={{ alignContent: 'start' }}>
            <div className="kpi-card">
              <span className="kpi-label">Infrastructure &amp; Housing Subtotal</span>
              <NumberCurrency amount={subtotal} compact size="lg" />
              <div className="kpi-meta">{enabledIds.length} of 13 project heads active</div>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Contingency ({contingencyPct}%)</span>
              <NumberCurrency amount={contingency} compact size="lg" />
              <div className="kpi-meta">Price-escalation buffer</div>
            </div>
            <div className="kpi-card" style={{ borderColor: 'var(--primary)' }}>
              <span className="kpi-label">Total Preliminary Project Cost</span>
              <NumberCurrency amount={grandTotal} compact size="lg" />
              <div className="kpi-meta">~{formatINRCompact(Math.round(grandTotal / Math.max(1, houseCount)))} per household total</div>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Annual Operating &amp; Maintenance</span>
              <NumberCurrency amount={annualOM} compact size="lg" />
              <div className="kpi-meta">Upkeep for water, solar, clinic &amp; school</div>
            </div>
          </div>
        </div>

        {/* All 13 Adjustable Cost Rows with Visual Share Bars */}
        <div style={{ display: 'grid', gap: 8 }}>
          {budgetRows.map((row) => (
            <div key={row.id} className={`devp-budget-row ${row.enabled ? '' : 'is-off'}`}>
              <button
                type="button"
                role="checkbox"
                aria-checked={row.enabled}
                className="devp-row-check"
                onClick={() => toggleLine(row.id)}
              >
                <span className={`check-box-square ${row.enabled ? 'on' : ''}`}>
                  {row.enabled && <Icon name="check" size={12} />}
                </span>
              </button>
              <div style={{ flex: 1, minWidth: 180 }}>
                <strong style={{ fontSize: '0.86rem' }}>{row.category}</strong>
                <div className="field-hint">{row.unitLabel} — {row.notes}</div>
                {row.enabled && (
                  <div className="progress-track" style={{ marginTop: 6, height: 6 }}>
                    <div
                      className="progress-fill"
                      style={{ width: `${Math.max(4, Math.round((row.amount / maxBar) * 100))}%` }}
                    />
                  </div>
                )}
              </div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '0.9rem', minWidth: 112, textAlign: 'right' }}>
                {row.enabled ? formatINR(row.amount) : 'Excluded'}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
