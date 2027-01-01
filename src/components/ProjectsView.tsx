import React, { useMemo, useState } from 'react'
import { Icon } from './Icons'
import { ActionButton } from './ActionButton'
import { NumberCurrency } from './NumberUI'
import {
  formatINR,
  PROJECT_WORKFLOW_STAGES,
  STATUS_LABELS,
  type VillageProject,
} from '../data/villageData'

interface ProjectsViewProps {
  projects: VillageProject[]
  onAddProject: (p: VillageProject) => void
  onAdvanceStage: (id: string) => void
  canSubmit: boolean
  canManage: boolean
}

export function ProjectsView({
  projects,
  onAddProject,
  onAdvanceStage,
  canSubmit,
  canManage,
}: ProjectsViewProps) {
  const [sectorFilter, setSectorFilter] = useState<string>('All')
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? '')
  const [showReportForm, setShowReportForm] = useState(false)

  // Report new problem form
  const [title, setTitle] = useState('')
  const [location, setLocation] = useState('')
  const [sector, setSector] = useState<VillageProject['sector']>('Water')
  const [problem, setProblem] = useState('')
  const [households, setHouseholds] = useState(25)

  const sectors = ['All', 'Water', 'Roads', 'Solar & Energy', 'Education', 'Healthcare', 'Agriculture', 'Environment']

  const filtered = useMemo(
    () => (sectorFilter === 'All' ? projects : projects.filter((p) => p.sector === sectorFilter)),
    [projects, sectorFilter],
  )

  const active = filtered.find((p) => p.id === selectedId) || filtered[0] || null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !problem.trim()) return
    const next: VillageProject = {
      id: `PRJ-${String(projects.length + 1).padStart(2, '0')}`,
      name: title.trim(),
      location: location.trim() || 'Location pending field verification',
      sector,
      stageIndex: 0,
      status: 'proposed',
      estimatedCost: 0,
      approvedBudget: 0,
      fundingSource: 'To be determined after technical verification',
      authority: 'Gram Panchayat / Concerned Department',
      permissionStatus: 'Not yet submitted',
      problem: problem.trim(),
      solution: 'Pending engineering review & community consultation.',
      milestones: ['Field verification', 'Root-cause check', 'Cost estimate', 'Gram Sabha review'],
      maintenancePlan: 'To be prepared during proposal stage.',
      affectedHouseholds: households,
      missingInfo: 'Technical cost estimate, photos, and site verification needed.',
      targetDate: 'TBD',
    }
    onAddProject(next)
    setSelectedId(next.id)
    setTitle('')
    setLocation('')
    setProblem('')
    setShowReportForm(false)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <div className="section-eyebrow">
            <Icon name="folder" size={14} /> 11-Stage Democratic Project Lifecycle
          </div>
          <h1 className="section-title">Development Projects &amp; Issue Workflow</h1>
          <p className="section-desc">
            Every project progresses transparently from problem report and root-cause verification through Gram Sabha approval, implementation, inspection, and audit.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-cta"
          disabled={!canSubmit}
          style={{ opacity: canSubmit ? 1 : 0.5 }}
          onClick={() => setShowReportForm((v) => !v)}
        >
          <Icon name="plus" size={16} /> Report Village Problem
        </button>
      </div>

      {!canSubmit && (
        <div className="callout callout-blue">
          <Icon name="info" size={16} />
          <div>Switch Role Preview to <strong>Resident</strong> or higher in the header to submit a new problem report.</div>
        </div>
      )}

      {showReportForm && canSubmit && (
        <form className="card" onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Report a New Village Problem (Stage 1)</h2>
          <div className="grid-3">
            <div className="field">
              <label className="field-label" htmlFor="rep-title">Issue / Project Title</label>
              <input
                id="rep-title"
                className="input"
                placeholder="e.g., Damaged culvert near Ward 3"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="rep-loc">Location / Ward</label>
              <input
                id="rep-loc"
                className="input"
                placeholder="e.g., Ward 3 Main Turn"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="rep-sector">Sector</label>
              <select
                id="rep-sector"
                className="select"
                value={sector}
                onChange={(e) => setSector(e.target.value as VillageProject['sector'])}
              >
                {sectors.slice(1).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid-split">
            <div className="field">
              <label className="field-label" htmlFor="rep-desc">Problem Description &amp; Suspected Root Cause</label>
              <textarea
                id="rep-desc"
                className="textarea"
                placeholder="Describe visible damage, safety risks, and likely cause (e.g., blocked drainage)..."
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="rep-hh">Approx Affected Households</label>
              <input
                id="rep-hh"
                type="number"
                className="input mono"
                min={1}
                max={500}
                value={households}
                onChange={(e) => setHouseholds(Math.max(1, +e.target.value || 1))}
              />
              <span className="field-hint">This app does not approve public works; entries log locally for review.</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setShowReportForm(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Submit to Workflow &amp; Audit Log</button>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="tabs-row">
        {sectors.map((s) => (
          <button
            key={s}
            type="button"
            className={`tab-pill ${sectorFilter === s ? 'active' : ''}`}
            onClick={() => setSectorFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Master-Detail */}
      <div className="grid-split">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className="card card-tight"
              style={{
                textAlign: 'left',
                borderColor: active?.id === p.id ? 'var(--primary)' : 'var(--border)',
                background: active?.id === p.id ? 'var(--primary-soft)' : 'var(--surface)',
                display: 'grid',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>{p.id} · {p.sector}</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  {p.delayed && <span className="badge badge-alert">Needs Review</span>}
                  <span className={`badge badge-${p.status}`}>{STATUS_LABELS[p.status]}</span>
                </div>
              </div>
              <strong style={{ fontSize: '0.96rem' }}>{p.name}</strong>
              <div className="field-hint">{p.location} · Affects ~{p.affectedHouseholds} HH</div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${((p.stageIndex + 1) / PROJECT_WORKFLOW_STAGES.length) * 100}%` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--ink-secondary)' }}>
                <span>Stage {p.stageIndex + 1}/11: {PROJECT_WORKFLOW_STAGES[p.stageIndex]}</span>
                <span className="mono">{p.estimatedCost > 0 ? formatINR(p.estimatedCost) : 'Est. TBD'}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Project Detail */}
        {active && (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="mac-chrome-bar is-inset" aria-hidden="true">
              <span className="mac-chrome-left">
                <span className="mac-dots">
                  <span className="mac-dot mac-dot-close" />
                  <span className="mac-dot mac-dot-min" />
                  <span className="mac-dot mac-dot-max" />
                </span>
                <span className="mac-title">projects.vsip / {active.id}</span>
              </span>
              <span className="mac-status">Stage {active.stageIndex + 1} of 11</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
              <div>
                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>{active.id} · {active.sector}</div>
                <h2 style={{ margin: '4px 0 0', fontSize: '1.25rem' }}>{active.name}</h2>
              </div>
              <span className={`badge badge-${active.status}`}>{STATUS_LABELS[active.status]}</span>
            </div>

            <div>
              <div className="field-label" style={{ marginBottom: 8 }}>
                <span>Workflow Progress</span>
                <span className="num-tabular">{String(active.stageIndex + 1).padStart(2, '0')} / 11</span>
              </div>
              <div className="stepper">
                {PROJECT_WORKFLOW_STAGES.map((st, idx) => (
                  <span
                    key={st}
                    className={`step-chip ${idx < active.stageIndex ? 'done' : idx === active.stageIndex ? 'current' : ''}`}
                  >
                    <span className="num-tabular">{String(idx + 1).padStart(2, '0')}</span> · {st}
                  </span>
                ))}
              </div>
              {canManage && active.stageIndex < PROJECT_WORKFLOW_STAGES.length - 1 && (
                <ActionButton
                  variant="cta"
                  size="sm"
                  successLabel="Stage Advanced"
                  style={{ marginTop: 10 }}
                  onAction={() => onAdvanceStage(active.id)}
                >
                  Advance to Stage {active.stageIndex + 2}: {PROJECT_WORKFLOW_STAGES[active.stageIndex + 1]}
                </ActionButton>
              )}
            </div>

            <div className="grid-2" style={{ fontSize: '0.84rem' }}>
              <div className="card-alt" style={{ padding: 12, borderRadius: 10, border: '1px solid var(--border)' }}>
                <div className="field-hint">Estimated Cost</div>
                <div style={{ marginTop: 4 }}>
                  {active.estimatedCost > 0 ? (
                    <NumberCurrency amount={active.estimatedCost} size="md" />
                  ) : (
                    <span className="num-tabular" style={{ fontWeight: 700, fontSize: '1.05rem' }}>Pending Survey</span>
                  )}
                </div>
              </div>
              <div className="card-alt" style={{ padding: 12, borderRadius: 10, border: '1px solid var(--border)' }}>
                <div className="field-hint">Approved Budget</div>
                <div style={{ marginTop: 4 }}>
                  {active.approvedBudget > 0 ? (
                    <NumberCurrency amount={active.approvedBudget} size="md" />
                  ) : (
                    <NumberCurrency amount={0} size="md" zeroLabel="Not sanctioned" />
                  )}
                </div>
              </div>
            </div>

            {active.missingInfo && (
              <div className="callout callout-warn">
                <Icon name="warn" size={16} />
                <div><strong>Missing Information Flag:</strong> {active.missingInfo}</div>
              </div>
            )}

            <div style={{ display: 'grid', gap: 10, fontSize: '0.86rem' }}>
              <div><strong>Problem:</strong> {active.problem}</div>
              <div><strong>Proposed Solution:</strong> {active.solution}</div>
              <div><strong>Funding Source:</strong> {active.fundingSource}</div>
              <div><strong>Responsible Authority:</strong> {active.authority}</div>
              <div><strong>Permission Status:</strong> {active.permissionStatus}</div>
              <div><strong>Maintenance Plan:</strong> {active.maintenancePlan}</div>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
              <strong style={{ fontSize: '0.84rem' }}>Key Milestones</strong>
              <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: '0.82rem', color: 'var(--ink-secondary)', display: 'grid', gap: 4 }}>
                {active.milestones.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
