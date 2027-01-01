import React, { useMemo, useState } from 'react'
import { Icon } from './Icons'
import { GOV_SCHEMES } from '../data/villageData'

export function SchemesAndIntelligence() {
  const [tab, setTab] = useState<'schemes' | 'intelligence'>('schemes')
  const [levelFilter, setLevelFilter] = useState<'All' | 'Central' | 'Odisha State'>('All')
  const [search, setSearch] = useState('')

  // Voluntary Village Priority Scorer (never profiles individuals!)
  const [urgency, setUrgency] = useState(4)
  const [publicBenefit, setPublicBenefit] = useState(5)
  const [feasibility, setFeasibility] = useState(3)
  const [legalReadiness, setLegalReadiness] = useState(3)
  const [maintenanceEase, setMaintenanceEase] = useState(4)

  const priorityScore = useMemo(() => {
    const raw = urgency * 0.28 + publicBenefit * 0.28 + feasibility * 0.16 + legalReadiness * 0.16 + maintenanceEase * 0.12
    return Math.round((raw / 5) * 100)
  }, [urgency, publicBenefit, feasibility, legalReadiness, maintenanceEase])

  const filteredSchemes = useMemo(() => {
    return GOV_SCHEMES.filter((s) => {
      if (levelFilter !== 'All' && s.level !== levelFilter) return false
      if (!search.trim()) return true
      const q = search.toLowerCase()
      return (
        s.name.toLowerCase().includes(q) ||
        s.sector.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q)
      )
    })
  }, [levelFilter, search])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <div className="section-eyebrow">
            <Icon name="landmark" size={14} /> Policy Convergence &amp; Needs Analysis
          </div>
          <h1 className="section-title">Government Schemes &amp; Society Intelligence</h1>
          <p className="section-desc">
            Examine existing public programmes before proposing community funds, and score village needs fairly without profiling individuals.
          </p>
        </div>
        <div className="tabs-row">
          <button type="button" className={`tab-pill ${tab === 'schemes' ? 'active' : ''}`} onClick={() => setTab('schemes')}>
            Government Schemes ({GOV_SCHEMES.length})
          </button>
          <button type="button" className={`tab-pill ${tab === 'intelligence' ? 'active' : ''}`} onClick={() => setTab('intelligence')}>
            Society Intelligence &amp; Scorer
          </button>
        </div>
      </div>

      {tab === 'schemes' ? (
        <>
          <div className="callout callout-blue">
            <Icon name="info" size={18} />
            <div>
              <strong>Official Sources Only:</strong> VSIP Society is not a government portal and never guarantees scheme approval. Always verify current guidelines, deadlines, and eligibility directly on the official `.gov.in` / `.nic.in` links below.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="tabs-row">
              {(['All', 'Central', 'Odisha State'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  className={`tab-pill ${levelFilter === lvl ? 'active' : ''}`}
                  onClick={() => setLevelFilter(lvl)}
                >
                  {lvl}
                </button>
              ))}
            </div>
            <input
              type="search"
              className="input"
              style={{ maxWidth: 280 }}
              placeholder="Search scheme, sector, dept..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search government schemes"
            />
          </div>

          <div className="grid-2">
            {filteredSchemes.map((s) => (
              <div key={s.id} className="card card-tight" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span className={`badge ${s.level === 'Central' ? 'badge-approved' : 'badge-verified'}`}>{s.level}</span>
                  <span className="badge badge-estimated">{s.sector}</span>
                </div>
                <h2 style={{ margin: 0, fontSize: '1.05rem' }}>{s.name}</h2>
                <div className="field-hint">{s.department}</div>
                <div style={{ fontSize: '0.83rem', display: 'grid', gap: 6 }}>
                  <div><strong>Eligibility:</strong> {s.eligibility}</div>
                  <div><strong>Process:</strong> {s.process}</div>
                  <div><strong>Common Documents:</strong> {s.documents.join(', ')}</div>
                </div>
                <div style={{ marginTop: 'auto', paddingTop: 10, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="field-hint">{s.lastVerified}</span>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-sm btn-secondary"
                  >
                    Official Portal <Icon name="external" size={13} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="grid-split">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="mac-chrome-bar is-inset" aria-hidden="true">
              <span className="mac-chrome-left">
                <span className="mac-dots">
                  <span className="mac-dot mac-dot-close" />
                  <span className="mac-dot mac-dot-min" />
                  <span className="mac-dot mac-dot-max" />
                </span>
                <span className="mac-title">intelligence.matrix — root-cause</span>
              </span>
              <span className="mac-status">Anonymised</span>
            </div>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Visible Problem vs Root-Cause Matrix</h2>
            <p className="field-hint" style={{ margin: 0 }}>
              Voluntary, anonymised ward-level assessment — never ranks or secretly profiles individual residents.
            </p>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Sector</th>
                    <th>Visible Problem</th>
                    <th>Root Cause to Verify</th>
                    <th>Community Role</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Roads</strong></td>
                    <td>Broken surface &amp; mud</td>
                    <td>Blocked drainage &amp; weak maintenance</td>
                    <td>Map outfall &amp; submit PMGSY/GP request</td>
                  </tr>
                  <tr>
                    <td><strong>Water</strong></td>
                    <td>Summer tap shortage</td>
                    <td>Silted pond &amp; low recharge</td>
                    <td>Quality log + Gram Sabha desilting plan</td>
                  </tr>
                  <tr>
                    <td><strong>Agriculture</strong></td>
                    <td>High diesel irrigation cost</td>
                    <td>Lack of shared solar pump access</td>
                    <td>Consent-based FPO/co-op application</td>
                  </tr>
                  <tr>
                    <td><strong>Education</strong></td>
                    <td>Limited digital literacy</td>
                    <td>No quiet solar-powered study hub</td>
                    <td>Volunteer mentors + offline STEM library</td>
                  </tr>
                  <tr>
                    <td><strong>Governance</strong></td>
                    <td>Low meeting participation</td>
                    <td>Unclear agendas &amp; missing updates</td>
                    <td>Multilingual Odia/Hindi notices &amp; minutes</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="mac-chrome-bar is-inset" aria-hidden="true">
              <span className="mac-chrome-left">
                <span className="mac-dots">
                  <span className="mac-dot mac-dot-close" />
                  <span className="mac-dot mac-dot-min" />
                  <span className="mac-dot mac-dot-max" />
                </span>
                <span className="mac-title">scorer.priority — fair-band</span>
              </span>
              <span className="mac-status">Score {priorityScore}/100</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Fair Project Priority Scorer</h2>
              <span className="mono badge badge-verified" style={{ fontSize: '0.85rem', padding: '5px 12px' }}>
                {priorityScore} / 100
              </span>
            </div>
            <p className="field-hint" style={{ margin: 0 }}>
              Transparent criteria for Gram Sabha discussion (weights: Urgency 28%, Public Benefit 28%, Feasibility 16%, Legal 16%, Maintenance 12%).
            </p>

            {[
              { label: 'Urgency & Safety Impact', val: urgency, set: setUrgency },
              { label: 'Public Benefit (Broad HH Reach)', val: publicBenefit, set: setPublicBenefit },
              { label: 'Technical Feasibility', val: feasibility, set: setFeasibility },
              { label: 'Legal & Land Permission Readiness', val: legalReadiness, set: setLegalReadiness },
              { label: 'Long-term Maintenance Simplicity', val: maintenanceEase, set: setMaintenanceEase },
            ].map((c) => (
              <div key={c.label} className="field">
                <label className="field-label">
                  <span>{c.label}</span>
                  <span className="mono">{c.val} / 5</span>
                </label>
                <input
                  type="range"
                  className="range-input"
                  min={1}
                  max={5}
                  value={c.val}
                  onChange={(e) => c.set(+e.target.value)}
                />
              </div>
            ))}

            <div className="callout callout-green">
              <Icon name="check" size={16} />
              <div>
                <strong>Recommendation Band:</strong>{' '}
                {priorityScore >= 75
                  ? 'High Priority — Ready for Gram Sabha agenda placement.'
                  : priorityScore >= 55
                  ? 'Medium Priority — Resolve missing surveys or permissions first.'
                  : 'Deferred — Address legal, feasibility, or maintenance gaps before funding.'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
