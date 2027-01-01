import React, { useMemo, useState } from 'react'
import { Icon } from './Icons'
import { AnimatedNumber } from './NumberUI'
import { formatINR } from '../data/villageData'
import {
  COMMUNITY_11_ROLES,
  INITIAL_10_PROGRAMS,
  type VillageProgramItem,
} from '../data/villageSipMasterData'

interface PeopleAndProgramsViewProps {
  onAudit?: (msg: string) => void
}

export function PeopleAndProgramsView({ onAudit }: PeopleAndProgramsViewProps) {
  const [tab, setTab] = useState<'programs' | 'people'>('programs')
  const [programs, setPrograms] = useState<VillageProgramItem[]>(INITIAL_10_PROGRAMS)
  const [downloaded, setDownloaded] = useState(false)

  const avgProgress = useMemo(
    () => Math.round(programs.reduce((s, p) => s + p.progressPct, 0) / programs.length),
    [programs],
  )
  const totalBudget = useMemo(
    () => programs.reduce((s, p) => s + p.budgetINR, 0),
    [programs],
  )

  const updateProgress = (id: string, pct: number) => {
    setPrograms((prev) => prev.map((p) => (p.id === id ? { ...p, progressPct: pct } : p)))
  }

  const downloadReport = () => {
    const report = {
      platform: 'VILLAGE SIP SYSTEM',
      generatedAt: new Date().toISOString(),
      disclaimer: 'Preliminary planning data. Verify against Gram Sabha resolutions and statutory audits.',
      totalProgrammes: programs.length,
      averageCompletionPct: avgProgress,
      totalIndicativeBudgetINR: totalBudget,
      programmes: programs,
      communityRolesCount: COMMUNITY_11_ROLES.length,
    }
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'village-sip-programmes-report.json'
    a.click()
    URL.revokeObjectURL(url)
    setDownloaded(true)
    onAudit?.('Exported People & Programs JSON progress report')
    window.setTimeout(() => setDownloaded(false), 2200)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
      <section className="card card-tight">
        <div className="mac-chrome-bar is-inset" aria-hidden="true">
          <span className="mac-chrome-left">
            <span className="mac-dots">
              <span className="mac-dot mac-dot-close" />
              <span className="mac-dot mac-dot-min" />
              <span className="mac-dot mac-dot-max" />
            </span>
            <span className="mac-title">module.04 / people-and-programs</span>
          </span>
          <span className="mac-status">11 Roles · 10 Managed Programs</span>
        </div>

        <div className="section-header" style={{ marginBottom: 12 }}>
          <div>
            <div className="section-eyebrow">
              <Icon name="users" size={14} /> MODULE 04 · PEOPLE, GOVERNANCE &amp; PROGRAM MANAGEMENT
            </div>
            <h1 className="section-title" style={{ marginBottom: 2 }}>
              People &amp; Village Programmes Workspace
            </h1>
            <p className="field-hint" style={{ margin: 0 }}>
              Structured community responsibilities across 11 resident &amp; civic roles and live workflow tracking across 10 village programmes.
            </p>
          </div>
          <button
            type="button"
            className={`btn btn-sm ${downloaded ? 'btn-success-state' : 'btn-cta'}`}
            onClick={downloadReport}
          >
            {downloaded ? (
              <span className="btn-success-inner">
                <Icon name="check" size={14} /> Report Downloaded
              </span>
            ) : (
              <>
                <Icon name="download" size={14} /> Download Report
              </>
            )}
          </button>
        </div>

        <div className="grid-3">
          <div className="kpi-card">
            <span className="kpi-label">Active Programmes</span>
            <strong style={{ fontSize: '1.35rem' }}><AnimatedNumber value={programs.length} /> Categories</strong>
            <div className="kpi-meta">Full 36-month coordination matrix</div>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Portfolio Readiness</span>
            <strong style={{ fontSize: '1.35rem', color: 'var(--primary)' }}>
              <AnimatedNumber value={avgProgress} />% Average
            </strong>
            <div className="kpi-meta">Adjust sliders below to simulate tracking</div>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Preliminary Programme Budget</span>
            <strong style={{ fontSize: '1.35rem' }}>{formatINR(totalBudget)}</strong>
            <div className="kpi-meta">Illustrative estimate · Requires formal sanction</div>
          </div>
        </div>
      </section>

      <div className="tabs-row" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'programs'}
          className={`tab-pill ${tab === 'programs' ? 'active' : ''}`}
          onClick={() => setTab('programs')}
        >
          10 Development Programmes
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'people'}
          className={`tab-pill ${tab === 'people' ? 'active' : ''}`}
          onClick={() => setTab('people')}
        >
          11 Community &amp; Civic Roles
        </button>
      </div>

      {tab === 'programs' ? (
        <section className="grid-2">
          {programs.map((prog) => (
            <article key={prog.id} className="card card-tight" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-approved">{prog.timeline}</span>
                <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary)' }}>
                  {formatINR(prog.budgetINR)}
                </span>
              </div>
              <h2 style={{ margin: 0, fontSize: '1.05rem' }}>{prog.category}</h2>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{prog.objective}</p>

              <div className="s3d-spec-grid">
                <div><strong>Responsible:</strong> {prog.owner}</div>
                <div><strong>Resources:</strong> {prog.resources}</div>
                <div><strong>KPI Target:</strong> {prog.kpi}</div>
                <div><strong>Monitoring:</strong> {prog.monitoring}</div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {prog.steps.map((s, idx) => (
                  <span key={s} className="consti-chip" style={{ background: 'var(--surface-alt)', color: 'var(--ink)', borderColor: 'var(--border)' }}>
                    {idx + 1}. {s}
                  </span>
                ))}
              </div>

              <label className="consti-slider-row">
                <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Implementation Progress</span>
                  <strong>{prog.progressPct}%</strong>
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={prog.progressPct}
                  onChange={(e) => updateProgress(prog.id, Number(e.target.value))}
                />
              </label>
            </article>
          ))}
        </section>
      ) : (
        <section className="grid-3">
          {COMMUNITY_11_ROLES.map((r) => (
            <article key={r.id} className="card card-tight" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className="badge badge-estimated" style={{ alignSelf: 'flex-start' }}>{r.group}</span>
              <h2 style={{ margin: 0, fontSize: '1.02rem' }}>{r.role}</h2>
              <ul className="consti-scene-list">
                {r.responsibilities.map((resp) => (
                  <li key={resp}>{resp}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      )}
    </div>
  )
}
