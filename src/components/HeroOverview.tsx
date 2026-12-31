import React from 'react'
import { Icon } from './Icons'
import { NightToDayHero } from './NightToDayHero'
import type { Translation } from '../i18n'
import {
  formatINRCompact,
  INITIAL_GRIEVANCES,
  INITIAL_MEETINGS,
  PILOT_VILLAGE,
  SERVICE_INDICATORS,
  STATUS_LABELS,
  type VillageProject,
} from '../data/villageData'
import type { VsipParams } from './VsipCalculator'

export type PageId =
  | 'overview'
  | 'studio3d'
  | 'vsip'
  | 'projects'
  | 'schemes'
  | 'sectors'
  | 'governance'
  | 'analytics'

interface HeroOverviewProps {
  t: Translation
  projects: VillageProject[]
  vsipParams: VsipParams
  onNavigate: (page: PageId) => void
  onOpenAssistant: () => void
}

export function HeroOverview({
  t,
  projects,
  vsipParams,
  onNavigate,
  onOpenAssistant,
}: HeroOverviewProps) {
  const periodsPerYear =
    vsipParams.frequency === 'monthly' ? 12 : vsipParams.frequency === 'quarterly' ? 4 : 1
  const activeHh = Math.max(0, vsipParams.households - vsipParams.hardshipExemptCount)
  const yearlyPool = activeHh * vsipParams.perHousehold * periodsPerYear
  const totalEstimatedBudget = projects.reduce((s, p) => s + p.estimatedCost, 0)
  const totalApprovedBudget = projects.reduce((s, p) => s + p.approvedBudget, 0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
      {/* 3D Cursor-Reactive Glass-Card Hero + Night-to-Day Scroll Transition */}
      <NightToDayHero
        t={t}
        activeHh={activeHh}
        projectCount={projects.length}
        yearlyPool={yearlyPool}
        onNavigate={onNavigate}
      />

      {/* Compact Brand Design System Strip (60-30-10 · 8px Grid · 3-Tier Type Scale) */}
      <section className="card card-tight" aria-label="VSIP Society Design System Summary">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="section-eyebrow">VSIP Design System</div>
            <div className="type-section-label">60% Mist · 30% Forest · 10% Amber</div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span className="badge badge-estimated">8px Grid: 8 · 16 · 24 · 32 · 48</span>
            <span className="badge badge-approved">Fonts: Inter + Geist Mono</span>
            <span className="badge badge-proposed">Scale: 124 / 30 / 26</span>
          </div>
        </div>
        <div className="ds-swatch-bar" style={{ marginTop: 12 }} aria-hidden="true">
          <div style={{ background: 'var(--c-60)' }} />
          <div style={{ background: 'var(--c-30)' }} />
          <div style={{ background: 'var(--c-10)' }} />
        </div>
      </section>

      {/* Clear Financial Distinction Bar */}
      <section className="grid-4" aria-label="Financial status distinction">
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Total Proposed Budget</span>
            <span className="badge badge-estimated">Estimated</span>
          </div>
          <div className="kpi-value mono">{formatINRCompact(totalEstimatedBudget)}</div>
          <div className="kpi-meta">{projects.length} concept proposals awaiting final estimates</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Approved Budget</span>
            <span className="badge badge-approved">Illustrative</span>
          </div>
          <div className="kpi-value mono">{formatINRCompact(totalApprovedBudget)}</div>
          <div className="kpi-meta">Requires real Gram Sabha / authority sanction</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Recorded Contributions</span>
            <span className="badge badge-proposed">Pre-launch</span>
          </div>
          <div className="kpi-value mono">₹0</div>
          <div className="kpi-meta">No real pooled money accepted yet (legal review first)</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Verified Expenditure</span>
            <span className="badge badge-verified">Audited</span>
          </div>
          <div className="kpi-value mono">₹0</div>
          <div className="kpi-meta">Dual-auth receipts &amp; bank reconciliation required</div>
        </div>
      </section>

      {/* Interactive 3D Preview + Quick Actions */}
      <section className="grid-split">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div>
              <div className="section-eyebrow">Interactive Masterplan</div>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Conceptual 3D Village Twin</h2>
            </div>
            <button type="button" className="btn btn-sm btn-primary" onClick={() => onNavigate('studio3d')}>
              Launch 3D Studio <Icon name="arrowRight" size={14} />
            </button>
          </div>
          <img
            src="/images/masterplan-3d.jpg"
            alt="3D architectural diorama concept of a smart Indian village masterplan"
            className="media-card-img"
            style={{ cursor: 'pointer' }}
            onClick={() => onNavigate('studio3d')}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
            <span>11 toggleable GIS layers · Rotate, tilt, zoom &amp; place buildings</span>
            <span className="badge badge-proposed">Conceptual · Not Survey-Approved</span>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div className="section-eyebrow">{t.sections.quickActions}</div>
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Explore the Platform</h2>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {[
              { id: 'vsip' as PageId, icon: 'wallet' as const, title: 'VSIP Contribution Calculator', sub: '50 HH × ₹1,000/mo = ₹1.20 Cr in 20 yrs (flat math)' },
              { id: 'projects' as PageId, icon: 'folder' as const, title: 'Development Project Tracker', sub: '11-stage workflow from problem report to audit' },
              { id: 'schemes' as PageId, icon: 'landmark' as const, title: 'Government Schemes & Needs', sub: 'Central & Odisha portals + priority scorer' },
              { id: 'sectors' as PageId, icon: 'layers' as const, title: 'Sector Development Hubs', sub: 'Agriculture, Health, Education, Water & Economy' },
              { id: 'governance' as PageId, icon: 'shield' as const, title: 'Village Charter & Society Office', sub: 'Role access, audit trail, meetings & DPDP privacy' },
              { id: 'analytics' as PageId, icon: 'chart' as const, title: 'KPI & Analytics Dashboard', sub: 'Defined indicators with source & update date' },
            ].map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => onNavigate(q.id)}
                className="card-alt"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '11px 13px',
                  borderRadius: 12,
                  border: '1px solid var(--border)',
                  textAlign: 'left',
                  transition: 'background 0.16s ease',
                }}
              >
                <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--primary-soft)', color: 'var(--primary)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <Icon name={q.icon} size={17} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{q.title}</div>
                  <div className="field-hint">{q.sub}</div>
                </div>
                <Icon name="arrowRight" size={15} />
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenAssistant}
              className="btn btn-primary"
              style={{ justifyContent: 'center', marginTop: 4 }}
            >
              <Icon name="spark" size={16} /> Ask VSIP Development Assistant
            </button>
          </div>
        </div>
      </section>

      {/* Village Baseline Indicators */}
      <section className="card">
        <div className="section-header" style={{ marginBottom: 14 }}>
          <div>
            <div className="section-eyebrow">Baseline &amp; Transparency</div>
            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{t.sections.villageSnapshot}</h2>
          </div>
          <span className="badge badge-estimated">{PILOT_VILLAGE.dataDisclaimer}</span>
        </div>

        <div className="grid-3">
          {SERVICE_INDICATORS.map((ind) => (
            <div key={ind.id} className="kpi-card">
              <div className="kpi-top">
                <span className="field-hint">{ind.sector}</span>
                <span className={`badge badge-${ind.status}`}>{STATUS_LABELS[ind.status]}</span>
              </div>
              <div style={{ fontWeight: 650, fontSize: '0.94rem' }}>{ind.label}</div>
              <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)' }}>
                {ind.value}
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${ind.progress}%` }} />
              </div>
              <div className="kpi-meta">Source: {ind.source} · {ind.owner}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Announcements, Meetings & Grievances */}
      <section className="grid-3">
        <div className="card card-tight" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h3 style={{ margin: 0, fontSize: '1rem' }}>{t.sections.announcements}</h3>
          <div className="card-alt" style={{ padding: 11, borderRadius: 10, border: '1px solid var(--border)', fontSize: '0.83rem' }}>
            <strong>Baseline Survey Prep</strong>
            <p className="field-hint" style={{ margin: '4px 0 0' }}>
              Voluntary household data collection uses explicit consent under DPDP Rules 2025 alignment.
            </p>
          </div>
          <div className="card-alt" style={{ padding: 11, borderRadius: 10, border: '1px solid var(--border)', fontSize: '0.83rem' }}>
            <strong>Legal Review Priority</strong>
            <p className="field-hint" style={{ margin: '4px 0 0' }}>
              No real pooled funds accepted before Society/Trust/Cooperative registration and CA review.
            </p>
          </div>
        </div>

        <div className="card card-tight" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h3 style={{ margin: 0, fontSize: '1rem' }}>{t.sections.meetings}</h3>
          {INITIAL_MEETINGS.slice(0, 2).map((m) => (
            <div key={m.id} className="card-alt" style={{ padding: 11, borderRadius: 10, border: '1px solid var(--border)', fontSize: '0.83rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}>
                <strong>{m.title}</strong>
                <span className="badge badge-approved">{m.status}</span>
              </div>
              <div className="field-hint" style={{ marginTop: 4 }}>{m.date} · {m.venue}</div>
            </div>
          ))}
        </div>

        <div className="card card-tight" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h3 style={{ margin: 0, fontSize: '1rem' }}>{t.sections.recentGrievances}</h3>
          {INITIAL_GRIEVANCES.map((g) => (
            <div key={g.id} className="card-alt" style={{ padding: 11, borderRadius: 10, border: '1px solid var(--border)', fontSize: '0.83rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}>
                <strong>{g.category} ({g.ward})</strong>
                <span className="badge badge-proposed">{g.status}</span>
              </div>
              <div className="field-hint" style={{ marginTop: 4 }}>{g.description}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
