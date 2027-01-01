import React from 'react'
import { Icon, VsipSmileBadge } from './Icons'
import { NightToDayHero } from './NightToDayHero'
import { FuturisticHeroStage } from './FuturisticHeroStage'
import { AnimatedNumber, NumberCurrency, NumIndex } from './NumberUI'
import type { Translation } from '../i18n'
import {
  COLOUR_PRESETS,
  LETTER_STYLES,
  type AppearanceConfig,
} from '../data/themePresets'
import {
  INITIAL_GRIEVANCES,
  INITIAL_MEETINGS,
  PILOT_VILLAGE,
  SERVICE_INDICATORS,
  STATUS_LABELS,
  type VillageProject,
} from '../data/villageData'
import type { VsipParams } from './VsipCalculator'
import type { ConstitutionTabId } from './VillageConstitutionView'
import { GRADUATE_CHECKLIST_ITEMS } from '../data/koyaConstitutionData'

export type PageId =
  | 'overview'
  | 'studio3d'
  | 'vsip'
  | 'projects'
  | 'schemes'
  | 'sectors'
  | 'governance'
  | 'analytics'
  | 'presentation'
  | 'constitution'
  | 'blackmatrix'
  | 'development'
  | 'programs'

interface HeroOverviewProps {
  t: Translation
  projects: VillageProject[]
  vsipParams: VsipParams
  appearance: AppearanceConfig
  onChangeAppearance: (next: AppearanceConfig) => void
  onOpenThemeStudio: () => void
  onNavigate: (page: PageId) => void
  onOpenAssistant: () => void
  checkedConstitutionIds: string[]
  onToggleConstitutionCheck: (id: string) => void
  onOpenConstitutionTab: (tab: ConstitutionTabId) => void
}

export function HeroOverview({
  t,
  projects,
  vsipParams,
  appearance,
  onChangeAppearance,
  onOpenThemeStudio,
  onNavigate,
  onOpenAssistant,
  checkedConstitutionIds,
  onToggleConstitutionCheck,
  onOpenConstitutionTab,
}: HeroOverviewProps) {
  const periodsPerYear =
    vsipParams.frequency === 'monthly' ? 12 : vsipParams.frequency === 'quarterly' ? 4 : 1
  const activeHh = Math.max(0, vsipParams.households - vsipParams.hardshipExemptCount)
  const yearlyPool = activeHh * vsipParams.perHousehold * periodsPerYear
  const totalEstimatedBudget = projects.reduce((s, p) => s + p.estimatedCost, 0)
  const totalApprovedBudget = projects.reduce((s, p) => s + p.approvedBudget, 0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
      {/* Pure-White Minimal Futuristic Dual-Image Reveal Hero Showcase */}
      <FuturisticHeroStage onNavigate={onNavigate} />

      {/* VILLAGE SIP SYSTEM — 4 Flagship Interactive Pillar Modules */}
      <section className="card sip-pillars-deck" aria-label="VILLAGE SIP SYSTEM Core Modules">
        <div className="mac-chrome-bar is-inset" aria-hidden="true">
          <span className="mac-chrome-left">
            <span className="mac-dots">
              <span className="mac-dot mac-dot-close" />
              <span className="mac-dot mac-dot-min" />
              <span className="mac-dot mac-dot-max" />
            </span>
            <span className="mac-title">village.sip.system / core-workspace</span>
          </span>
          <span className="mac-status">Plan Better · Build Smarter · Empower Every Village</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div className="section-eyebrow">Smart Village Investment, Development &amp; Community Platform</div>
            <h1 style={{ margin: '4px 0 4px', fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)', letterSpacing: '-0.025em' }}>
              VILLAGE SIP SYSTEM
            </h1>
            <p className="field-hint" style={{ margin: 0, fontSize: '0.94rem' }}>
              “Building Sustainable Villages. Empowering Communities. Investing in the Future.”
            </p>
          </div>
          <span className="badge badge-approved">4 Core Interactive Modules</span>
        </div>

        <div className="grid-4">
          {[
            {
              num: '01',
              page: 'blackmatrix' as PageId,
              title: 'BLACK MATRIX',
              sub: 'Investment Education & SIP Calculator',
              desc: 'Indian & Global market profiles, Alphabet vs SpaceX/Anthropic disclosures & interactive compounding charts.',
              tone: 'is-black',
            },
            {
              num: '02',
              page: 'development' as PageId,
              title: 'VILLAGE DEVELOPMENT',
              sub: '16-Section Presentation & Cost Engine',
              desc: 'Before/After masterplan metrics, blended funding safeguards & adjustable 80-house budget model.',
              tone: 'is-green',
            },
            {
              num: '03',
              page: 'studio3d' as PageId,
              title: 'SMART VILLAGE 3D',
              sub: 'Three.js 80-House & Hologram HUD',
              desc: 'Orbit, First-Person walk, Day/Night lights, Villa floorplan tour, Smart School, Clinic & Auditorium.',
              tone: 'is-cyan',
            },
            {
              num: '04',
              page: 'programs' as PageId,
              title: 'PEOPLE & PROGRAMS',
              sub: '11 Community Roles & 10 Programmes',
              desc: 'Track rural skills, SHGs, education, health, agriculture KPIs & export JSON progress reports.',
              tone: 'is-gold',
            },
          ].map((mod) => (
            <button
              key={mod.num}
              type="button"
              className={`sip-pillar-card ${mod.tone}`}
              onClick={() => onNavigate(mod.page)}
            >
              <div className="sip-pillar-top">
                <span className="mono">{mod.num}</span>
                <Icon name="arrowRight" size={14} />
              </div>
              <strong>{mod.title}</strong>
              <span className="sip-pillar-sub">{mod.sub}</span>
              <p>{mod.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* 3D Cursor-Reactive Glass-Card Hero + Night-to-Day Scroll Transition */}
      <NightToDayHero
        t={t}
        activeHh={activeHh}
        projectCount={projects.length}
        yearlyPool={yearlyPool}
        onNavigate={onNavigate}
      />

      {/* MacBook Smile Welcome & Design System Strip */}
      <section className="card card-tight smile-welcome-card" aria-label="VSIP Smile Welcome">
        <div className="mac-chrome-bar is-inset" aria-hidden="true">
          <span className="mac-chrome-left">
            <span className="mac-dots">
              <span className="mac-dot mac-dot-close" />
              <span className="mac-dot mac-dot-min" />
              <span className="mac-dot mac-dot-max" />
            </span>
            <span className="mac-title">finder.vsip / hello-village</span>
          </span>
          <span className="mac-status">Smile · Clarity · Trust</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <VsipSmileBadge size={46} />
            <div>
              <div className="section-eyebrow" style={{ marginBottom: 3 }}>
                <Icon name="smile" size={13} /> Citizen-First Smile Design
              </div>
              <div className="type-section-label">Simple, Honest &amp; Welcoming Village Tools</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span className="smile-chip">
              <Icon name="smile" size={14} /> Elder-Friendly Clarity
            </span>
            <span className="badge badge-estimated">60% Mist · 30% Forest · 10% Amber</span>
            <span className="badge badge-approved">Fonts: Inter + Geist Mono</span>
          </div>
        </div>
        <div className="ds-swatch-bar" style={{ marginTop: 12 }} aria-hidden="true">
          <div style={{ background: 'var(--c-60)' }} />
          <div style={{ background: 'var(--c-30)' }} />
          <div style={{ background: 'var(--c-10)' }} />
        </div>

        {/* Inline Multi-Choice Theme Colours & Letter Styles Strip */}
        <div className="quick-theme-strip" style={{ marginTop: 12 }}>
          <div className="quick-swatch-row">
            <span className="mono" style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--ink-secondary)' }}>
              Colour Theme:
            </span>
            {COLOUR_PRESETS.map((p) => {
              const active = appearance.presetId === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  title={p.name}
                  aria-label={`Select ${p.name} colour theme`}
                  aria-pressed={active}
                  className={`quick-swatch-btn ${active ? 'active' : ''}`}
                  style={{ background: p.lightPrimary }}
                  onClick={() =>
                    onChangeAppearance({
                      ...appearance,
                      presetId: p.id,
                      customBg: p.lightBg,
                      customPrimary: p.lightPrimary,
                      customAccent: p.lightAccent,
                    })
                  }
                >
                  {active && <Icon name="check" size={13} />}
                </button>
              )
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <div className="tabs-row" role="group" aria-label="Quick letter style">
              {LETTER_STYLES.map((ls) => {
                const active = appearance.letterStyle === ls.id
                return (
                  <button
                    key={ls.id}
                    type="button"
                    className={`tab-pill ${active ? 'active' : ''}`}
                    style={{ minHeight: 28, paddingInline: 10, fontSize: '0.74rem', fontFamily: ls.fontStack }}
                    onClick={() => onChangeAppearance({ ...appearance, letterStyle: ls.id })}
                  >
                    {active ? '✓ ' : ''}
                    {ls.name.split(' ')[0]}
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              style={{ minHeight: 32 }}
              onClick={() => onNavigate('presentation')}
            >
              <Icon name="book" size={14} /> 16:9 Theme Board
            </button>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              style={{ minHeight: 32 }}
              onClick={onOpenThemeStudio}
            >
              <Icon name="palette" size={14} /> Edit &amp; Check Options
            </button>
          </div>
        </div>
      </section>

      {/* Home Page Option: Under Graduate in Village Constitution & Parliament System */}
      <section
        className="card consti-home-option"
        aria-label="Under Graduate Village Constitution and Parliament System"
      >
        <div className="mac-chrome-bar is-inset" aria-hidden="true">
          <span className="mac-chrome-left">
            <span className="mac-dots">
              <span className="mac-dot mac-dot-close" />
              <span className="mac-dot mac-dot-min" />
              <span className="mac-dot mac-dot-max" />
            </span>
            <span className="mac-title">home.option / undergraduate-village-parliament</span>
          </span>
          <span className="mac-status">NITI · NYAYA · NIRMAAN</span>
        </div>

        <div className="consti-home-top">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 4 }}>
              <Icon name="book" size={13} /> New Home Option · Check Here to Explore
            </div>
            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
              Undergraduate &amp; Citizen Option: Village Constitution &amp; Parliament System
            </h2>
            <p className="field-hint" style={{ margin: '4px 0 0', maxWidth: '70ch' }}>
              Complete 11-Part study of the <em>Moden Koya Adivasi Society Constitution (2025)</em>,
              8-Department Parliament &amp; Article 12 voting simulation, 12-Scene Hindi Documentary Video Prompt,
              and PESA/FRA Legal Review.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-cta"
            onClick={() => onOpenConstitutionTab('parts')}
          >
            <Icon name="arrowRight" size={15} /> Open Village Constitution &amp; Parliament
          </button>
        </div>

        <div className="grid-2">
          {GRADUATE_CHECKLIST_ITEMS.map((item) => {
            const isChecked = checkedConstitutionIds.includes(item.id)
            return (
              <button
                key={item.id}
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                className={`check-row-btn ${isChecked ? 'checked' : ''}`}
                onClick={() => onToggleConstitutionCheck(item.id)}
              >
                <span className={`check-box-square ${isChecked ? 'on' : ''}`}>
                  {isChecked && <Icon name="check" size={12} />}
                </span>
                <span style={{ flex: 1, textAlign: 'left' }}>
                  <strong style={{ display: 'block', fontSize: '0.84rem' }}>
                    Check here: {item.label}
                  </strong>
                  <span className="field-hint" style={{ fontSize: '0.73rem' }}>{item.tag}</span>
                </span>
              </button>
            )
          })}
        </div>

        <div className="consti-home-jumps">
          {(
            [
              ['parts', '11 Constitution Parts'],
              ['parliament', '8 Heads & Article 12'],
              ['documentary', '12-Scene Video Prompt'],
              ['graphics', 'Documentary Graphics'],
              ['legal', 'Legal & PESA Review'],
            ] as [ConstitutionTabId, string][]
          ).map(([tabId, label]) => (
            <button
              key={tabId}
              type="button"
              className="btn btn-sm btn-secondary"
              style={{ minHeight: 32 }}
              onClick={() => onOpenConstitutionTab(tabId)}
            >
              {label} <Icon name="arrowRight" size={12} />
            </button>
          ))}
        </div>
      </section>

      {/* Clear Financial Distinction Bar */}
      <section className="grid-4" aria-label="Financial status distinction">
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Total Proposed Budget</span>
            <span className="badge badge-estimated">Estimated</span>
          </div>
          <NumberCurrency amount={totalEstimatedBudget} compact size="lg" />
          <div className="kpi-meta"><AnimatedNumber value={projects.length} /> concept proposals awaiting final estimates</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Approved Budget</span>
            <span className="badge badge-approved">Illustrative</span>
          </div>
          <NumberCurrency amount={totalApprovedBudget} compact size="lg" />
          <div className="kpi-meta">Requires real Gram Sabha / authority sanction</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Recorded Contributions</span>
            <span className="badge badge-proposed">Pre-launch</span>
          </div>
          <NumberCurrency amount={0} size="lg" zeroLabel="None yet" />
          <div className="kpi-meta">No real pooled money accepted yet (legal review first)</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Verified Expenditure</span>
            <span className="badge badge-verified">Audited</span>
          </div>
          <NumberCurrency amount={0} size="lg" zeroLabel="Nil" />
          <div className="kpi-meta">Dual-auth receipts &amp; bank reconciliation required</div>
        </div>
      </section>

      {/* Interactive 3D Preview + Quick Actions */}
      <section className="grid-split">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="mac-chrome-bar is-inset" aria-hidden="true">
            <span className="mac-chrome-left">
              <span className="mac-dots">
                <span className="mac-dot mac-dot-close" />
                <span className="mac-dot mac-dot-min" />
                <span className="mac-dot mac-dot-max" />
              </span>
              <span className="mac-title">studio3d.canvas — masterplan</span>
            </span>
            <span className="mac-status">11 GIS Layers</span>
          </div>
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
              { id: 'blackmatrix' as PageId, icon: 'chart' as const, title: 'Black Matrix Investment Lab', sub: 'Indian & Global market education, Risk Matrix & SIP Calculator' },
              { id: 'development' as PageId, icon: 'landmark' as const, title: 'Village Development Presentation (16 Parts)', sub: 'Dynamic 80-house & 13-head Odisha infrastructure cost estimator' },
              { id: 'programs' as PageId, icon: 'users' as const, title: 'People & Village Programmes', sub: '11 citizen/staff roles & 10 tracked development programmes' },
              { id: 'constitution' as PageId, icon: 'book' as const, title: 'Village Constitution & Parliament', sub: '11-Part Koya Constitution, 8 Heads, Art. 12 & 12-Scene Video Studio' },
              { id: 'vsip' as PageId, icon: 'wallet' as const, title: 'VSIP Contribution Calculator', sub: '50 HH × ₹1,000/mo = ₹1.20 Cr in 20 yrs (flat math)' },
              { id: 'projects' as PageId, icon: 'folder' as const, title: 'Development Project Tracker', sub: '11-stage workflow from problem report to audit' },
              { id: 'schemes' as PageId, icon: 'landmark' as const, title: 'Government Schemes & Needs', sub: 'Central & Odisha portals + priority scorer' },
              { id: 'sectors' as PageId, icon: 'layers' as const, title: 'Sector Development Hubs', sub: 'Agriculture, Health, Education, Water & Economy' },
              { id: 'governance' as PageId, icon: 'shield' as const, title: 'Village Charter & Society Office', sub: 'Role access, audit trail, meetings & DPDP privacy' },
              { id: 'analytics' as PageId, icon: 'chart' as const, title: 'KPI & Analytics Dashboard', sub: 'Defined indicators with source & update date' },
            ].map((q, idx) => (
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
                <NumIndex index={idx + 1} />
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
          {SERVICE_INDICATORS.map((ind, idx) => (
            <div key={ind.id} className="kpi-card">
              <div className="kpi-top">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <NumIndex index={idx + 1} />
                  <span className="field-hint">{ind.sector}</span>
                </span>
                <span className={`badge badge-${ind.status}`}>{STATUS_LABELS[ind.status]}</span>
              </div>
              <div style={{ fontWeight: 650, fontSize: '0.94rem' }}>{ind.label}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <div className="num-tabular" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--primary)' }}>
                  {ind.value}
                </div>
                <span className="num-tabular field-hint" style={{ fontWeight: 600 }}>{ind.progress}%</span>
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
