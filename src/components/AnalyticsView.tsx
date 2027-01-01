import React, { useMemo } from 'react'
import { Icon } from './Icons'
import { AnimatedNumber, NumberCurrency, NumIndex } from './NumberUI'
import {
  PROJECT_WORKFLOW_STAGES,
  SERVICE_INDICATORS,
  STATUS_LABELS,
  type VillageProject,
} from '../data/villageData'
import type { VsipParams } from './VsipCalculator'

interface AnalyticsViewProps {
  projects: VillageProject[]
  vsipParams: VsipParams
}

export function AnalyticsView({ projects, vsipParams }: AnalyticsViewProps) {
  const sectorBudgets = useMemo(() => {
    const map = new Map<string, number>()
    projects.forEach((p) => {
      map.set(p.sector, (map.get(p.sector) || 0) + p.estimatedCost)
    })
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1])
  }, [projects])

  const maxSector = Math.max(...sectorBudgets.map((s) => s[1]), 1)
  const participationPct = Math.round((vsipParams.households / 120) * 100)

  const stageBuckets = useMemo(() => {
    const early = projects.filter((p) => p.stageIndex <= 2).length
    const review = projects.filter((p) => p.stageIndex >= 3 && p.stageIndex <= 5).length
    const active = projects.filter((p) => p.stageIndex >= 6 && p.stageIndex <= 8).length
    const done = projects.filter((p) => p.stageIndex >= 9).length
    return [
      { label: 'Discovery (1–3)', count: early, color: '#8a9e93' },
      { label: 'Review & Approval (4–6)', count: review, color: '#b58427' },
      { label: 'Execution (7–9)', count: active, color: '#235a7d' },
      { label: 'Complete & Audit (10–11)', count: done, color: '#14452f' },
    ]
  }, [projects])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <div className="section-eyebrow">
            <Icon name="chart" size={14} /> Evidence-Based Performance Indicators
          </div>
          <h1 className="section-title">Analytics &amp; KPI Dashboard</h1>
          <p className="section-desc">
            Every indicator explicitly lists its definition, data source, update date, and responsible committee role — never decorative percentages.
          </p>
        </div>
      </div>

      <div className="grid-3">
        {/* Household Participation Ring */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textAlign: 'center' }}>
          <strong style={{ fontSize: '0.94rem' }}>Voluntary Participation (Simulated)</strong>
          <svg viewBox="0 0 120 120" width="136" height="136" role="img" aria-label={`Household participation ${Math.min(100, participationPct)} percent`}>
            <circle cx="60" cy="60" r="48" fill="none" stroke="var(--surface-hover)" strokeWidth="12" />
            <circle
              cx="60"
              cy="60"
              r="48"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${Math.min(100, participationPct) * 3.015} 302`}
              transform="rotate(-90 60 60)"
            />
            <text x="60" y="58" textAnchor="middle" fill="var(--ink)" fontSize="22" fontWeight="700" className="num-tabular">
              {Math.min(100, participationPct)}%
            </text>
            <text x="60" y="76" textAnchor="middle" fill="var(--ink-muted)" fontSize="10" className="num-tabular">
              {vsipParams.households} / 120 HH
            </text>
          </svg>
          <span className="badge badge-estimated">VSIP Calculator Input</span>
        </div>

        {/* Sector Budget Bars */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <strong style={{ fontSize: '0.94rem' }}>Estimated Budget by Sector</strong>
          <div style={{ display: 'grid', gap: 9 }}>
            {sectorBudgets.map(([sector, val], idx) => (
              <div key={sector} style={{ display: 'grid', gap: 4 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <NumIndex index={idx + 1} />
                    <span>{sector}</span>
                  </span>
                  <NumberCurrency amount={val} compact size="sm" />
                </div>
                <div className="progress-track">
                  <div className="progress-fill blue" style={{ width: `${(val / maxSector) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pipeline Stage Breakdown */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <strong style={{ fontSize: '0.94rem' }}>Project Lifecycle Pipeline</strong>
          <div style={{ display: 'grid', gap: 10 }}>
            {stageBuckets.map((b) => (
              <div key={b.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 12px', borderRadius: 10, background: 'var(--surface-alt)', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem' }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: b.color }} />
                  <span>{b.label}</span>
                </div>
                <strong className="num-tabular" style={{ fontSize: '1.05rem' }}>
                  <AnimatedNumber value={b.count} format={(n) => String(Math.round(n)).padStart(2, '0')} />
                </strong>
              </div>
            ))}
          </div>
          <span className="field-hint">Total tracked concepts: {projects.length} across {PROJECT_WORKFLOW_STAGES.length} stages</span>
        </div>
      </div>

      {/* KPI Governance Table */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="mac-chrome-bar is-inset" aria-hidden="true">
          <span className="mac-chrome-left">
            <span className="mac-dots">
              <span className="mac-dot mac-dot-close" />
              <span className="mac-dot mac-dot-min" />
              <span className="mac-dot mac-dot-max" />
            </span>
            <span className="mac-title">analytics.kpi.registry</span>
          </span>
          <span className="mac-status">{SERVICE_INDICATORS.length} Indicators</span>
        </div>
        <h2 style={{ margin: 0, fontSize: '1.15rem' }}>KPI Definitions, Sources &amp; Ownership</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>KPI Indicator</th>
                <th>Sector</th>
                <th>Current Value</th>
                <th>Status</th>
                <th>Data Source</th>
                <th>Last Updated</th>
                <th>Owner</th>
              </tr>
            </thead>
            <tbody>
              {SERVICE_INDICATORS.map((ind, idx) => (
                <tr key={ind.id}>
                  <td><NumIndex index={idx + 1} /></td>
                  <td><strong>{ind.label}</strong></td>
                  <td>{ind.sector}</td>
                  <td className="num-tabular" style={{ fontWeight: 600 }}>{ind.value}</td>
                  <td><span className={`badge badge-${ind.status}`}>{STATUS_LABELS[ind.status]}</span></td>
                  <td className="field-hint">{ind.source}</td>
                  <td className="num-tabular">{ind.updated}</td>
                  <td>{ind.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
