import React, { useMemo, useState } from 'react'
import { Icon } from './Icons'
import { NumIndex, AnimatedNumber } from './NumberUI'
import {
  ARTICLE_12_RULES,
  CONSTITUTION_PARTS,
  COUNCIL_DEPARTMENTS,
  DOCUMENTARY_META,
  DOCUMENTARY_SCENES,
  GRADUATE_CHECKLIST_ITEMS,
  GRAPHIC_SPECS,
  LEGAL_REVIEW_MATRIX,
  MASTER_VIDEO_PROMPT,
} from '../data/koyaConstitutionData'

export type ConstitutionTabId = 'parts' | 'parliament' | 'documentary' | 'graphics' | 'legal'

interface VillageConstitutionViewProps {
  initialTab?: ConstitutionTabId
  checkedModules: string[]
  onToggleModule: (id: string) => void
  onAudit?: (msg: string) => void
}

export function VillageConstitutionView({
  initialTab = 'parts',
  checkedModules,
  onToggleModule,
  onAudit,
}: VillageConstitutionViewProps) {
  const [activeTab, setActiveTab] = useState<ConstitutionTabId>(initialTab)
  const [partQuery, setPartQuery] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Interactive Scene 11 / Article 12 Hypothetical Session Simulator state
  const [motionMode, setMotionMode] = useState<'ordinary' | 'amendment'>('ordinary')
  const [presentAdults, setPresentAdults] = useState(84)
  const [yesVotes, setYesVotes] = useState(58)
  const [noVotes, setNoVotes] = useState(18)

  const abstainVotes = Math.max(0, presentAdults - yesVotes - noVotes)
  const requiredRatio = motionMode === 'ordinary' ? 0.5 : 2 / 3
  const yesShare = presentAdults > 0 ? yesVotes / presentAdults : 0
  const passed =
    motionMode === 'ordinary'
      ? yesVotes > presentAdults * 0.5
      : yesShare >= 2 / 3

  const filteredParts = useMemo(() => {
    const q = partQuery.trim().toLowerCase()
    if (!q) return CONSTITUTION_PARTS
    return CONSTITUTION_PARTS.filter(
      (p) =>
        p.partNum.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.referenceTitle.toLowerCase().includes(q),
    )
  }, [partQuery])

  const copyPrompt = async (id: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      onAudit?.(`Copied ${label} to clipboard`)
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2200)
    } catch {
      setCopiedId(id)
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2200)
    }
  }

  const completedPct = Math.round(
    (checkedModules.length / GRADUATE_CHECKLIST_ITEMS.length) * 100,
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
      {/* Scientific Documentary & Constitutional Hero Banner */}
      <section className="card consti-hero-banner" aria-label="Village Constitution Documentary Overview">
        <div className="mac-chrome-bar is-inset" aria-hidden="true">
          <span className="mac-chrome-left">
            <span className="mac-dots">
              <span className="mac-dot mac-dot-close" />
              <span className="mac-dot mac-dot-min" />
              <span className="mac-dot mac-dot-max" />
            </span>
            <span className="mac-title">koya.constitution / village-parliament-2025</span>
          </span>
          <span className="mac-status">16:9 Documentary · {DOCUMENTARY_META.duration}</span>
        </div>

        <div className="consti-hero-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <span className="consti-gold-pill">
                <Icon name="book" size={13} /> Undergraduate &amp; Citizen Civic System
              </span>
              <span className="badge badge-approved">Proposed 2025 Framework</span>
            </div>
            <h1 className="consti-main-title">{DOCUMENTARY_META.title}</h1>
            <p className="consti-sub-title">
              {DOCUMENTARY_META.subtitle} — <em>“{DOCUMENTARY_META.conceptHeadline}”</em>
            </p>
            <p className="consti-source-line">
              Source Analysis: <strong>{DOCUMENTARY_META.sourceDocument}</strong>
            </p>
            <div className="consti-meta-chips">
              <span className="consti-chip">Credit: {DOCUMENTARY_META.creatorCredit}</span>
              <span className="consti-chip">Narration: {DOCUMENTARY_META.narrationLanguage}</span>
              <span className="consti-chip">Subtitles: {DOCUMENTARY_META.subtitles}</span>
              <span className="consti-chip">{DOCUMENTARY_META.motto}</span>
            </div>
          </div>

          <div className="consti-crest-box">
            <div className="consti-crest-eyebrow">Constitutional Identity</div>
            <div className="consti-crest-motto">{DOCUMENTARY_META.motto}</div>
            <div className="consti-crest-slogan">“{DOCUMENTARY_META.slogan}”</div>
            <div className="consti-crest-swatches" aria-hidden="true">
              <span style={{ background: '#14452F' }} title="Dark Green #14452F" />
              <span style={{ background: '#F5EFE0' }} title="Warm Ivory #F5EFE0" />
              <span style={{ background: '#B8964F' }} title="Antique Gold #B8964F" />
            </div>
            <div className="consti-crest-caption">
              Dark Green · Ivory · Gold Scientific Documentary Palette
            </div>
          </div>
        </div>
      </section>

      {/* Graduate / Youth Civic Study Checklist */}
      <section className="card card-tight" aria-label="Undergraduate and Citizen Check Options">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 12,
          }}
        >
          <div>
            <div className="section-eyebrow">Undergraduate &amp; Civic Fellow Checklist</div>
            <h2 style={{ margin: 0, fontSize: '1.08rem' }}>
              Check &amp; Track Village Constitution Modules ({checkedModules.length}/
              {GRADUATE_CHECKLIST_ITEMS.length} · <AnimatedNumber value={completedPct} />%)
            </h2>
          </div>
          <div className="progress-track" style={{ width: 'min(260px, 100%)' }}>
            <div className="progress-fill" style={{ width: `${completedPct}%` }} />
          </div>
        </div>

        <div className="grid-2">
          {GRADUATE_CHECKLIST_ITEMS.map((item) => {
            const checked = checkedModules.includes(item.id)
            return (
              <button
                key={item.id}
                type="button"
                role="checkbox"
                aria-checked={checked}
                className={`check-row-btn ${checked ? 'checked' : ''}`}
                onClick={() => onToggleModule(item.id)}
              >
                <span className={`check-box-square ${checked ? 'on' : ''}`}>
                  {checked && <Icon name="check" size={12} />}
                </span>
                <span style={{ flex: 1, textAlign: 'left' }}>
                  <strong style={{ display: 'block', fontSize: '0.84rem' }}>{item.label}</strong>
                  <span className="field-hint" style={{ fontSize: '0.73rem' }}>{item.tag}</span>
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Module Navigation Tabs */}
      <div className="tabs-row" role="tablist" aria-label="Village Constitution sections">
        {(
          [
            ['parts', '01 · 11 Parts (I–XI)'],
            ['parliament', '02 · Parliament & Article 12'],
            ['documentary', '03 · 12-Scene Video Prompt'],
            ['graphics', '04 · Graphics & Visuals'],
            ['legal', '05 · Legal & PESA Review'],
          ] as [ConstitutionTabId, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            className={`tab-pill ${activeTab === id ? 'active' : ''}`}
            onClick={() => setActiveTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: Complete 11-Part Constitutional Analysis */}
      {activeTab === 'parts' && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Complete Document Breakdown · Pages 2–13</div>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                Moden Koya Adivasi Society Constitution (Parts I–XI)
              </h2>
            </div>
            <input
              type="search"
              className="input"
              style={{ maxWidth: 280 }}
              placeholder="Filter parts, rights, Article…"
              aria-label="Filter constitutional parts"
              value={partQuery}
              onChange={(e) => setPartQuery(e.target.value)}
            />
          </div>

          <div className="grid-3">
            {filteredParts.map((part, idx) => (
              <article key={part.id} className="consti-part-card">
                <div className="consti-part-top">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <NumIndex index={idx + 1} />
                    <strong>{part.partNum}</strong>
                  </span>
                  <span className="badge badge-approved">{part.pages}</span>
                </div>
                <h3 style={{ margin: 0, fontSize: '1rem' }}>{part.title}</h3>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                  {part.summary}
                </p>
                <div className="consti-ref-foot">
                  <span className="consti-ref-label">Case Reference · {part.referenceSource}</span>
                  <span>{part.referenceTitle}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* TAB 2: Village Parliament Hierarchy, 8 Heads, Article 12 & Live Voting Simulator */}
      {activeTab === 'parliament' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
          {/* Statutory Caution Callout */}
          <div className="consti-caution-box" role="note">
            <Icon name="info" size={18} />
            <div>
              <strong>Important Constitutional Boundary:</strong> This is a proposed voluntary community governance
              structure — <strong>not</strong> a replacement for the Constitution of India, statutory Gram Panchayat,
              Gram Sabha under applicable Panchayati Raj / PESA laws, police, or magistrate courts.
            </div>
          </div>

          {/* 4-Tier Structural Flowchart */}
          <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div className="section-eyebrow">Proposed Village-Level Governance Architecture</div>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>How Your Village Parliament Works</h2>
            </div>

            <div className="consti-org-tree">
              <div className="consti-org-tier tier-apex">
                <span className="consti-tier-tag">Tier 1 · Charter</span>
                <strong>VILLAGE CONSTITUTION</strong>
                <span>Supreme internal community framework, always subject to Indian law</span>
              </div>
              <div className="consti-org-arrow" aria-hidden="true">↓</div>
              <div className="consti-org-tier tier-assembly">
                <span className="consti-tier-tag">Tier 2 · Legislature</span>
                <strong>VILLAGE ASSEMBLY – GRAM SABHA</strong>
                <span>All adult village members (18+) • Public agenda &amp; participation • Democratic voting</span>
              </div>
              <div className="consti-org-arrow" aria-hidden="true">↓</div>
              <div className="consti-org-tier tier-council">
                <span className="consti-tier-tag">Tier 3 · Executive (3-Year Elected Terms)</span>
                <strong>ELECTED VILLAGE COUNCIL — EIGHT GOVERNANCE DEPARTMENTS</strong>
                <div className="consti-heads-grid">
                  {COUNCIL_DEPARTMENTS.map((dept) => (
                    <div key={dept.id} className="consti-head-card">
                      <div className="consti-head-top">
                        <span className="mono consti-head-num">{dept.number}</span>
                        <span className="badge badge-estimated">{dept.articleFocus}</span>
                      </div>
                      <strong>{dept.title}</strong>
                      <p>{dept.mandate}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="consti-org-arrow" aria-hidden="true">↓</div>
              <div className="consti-org-tier tier-audit">
                <span className="consti-tier-tag">Tier 4 · Accountability</span>
                <strong>IMPLEMENTATION &amp; PUBLIC ACCOUNTABILITY</strong>
                <span>Development Execution • Quarterly Reports • Open Audits • Public Citizen Review</span>
              </div>
            </div>
          </section>

          {/* Article 12 Procedure + Interactive Scene 11 Session Voting Simulator */}
          <section className="grid-split">
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="section-eyebrow">Article 12 Parliamentary Calendar</div>
              <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Meeting Procedure &amp; Quorum Rules</h3>
              <div style={{ display: 'grid', gap: 8 }}>
                {ARTICLE_12_RULES.map((rule, idx) => (
                  <div key={idx} className="consti-rule-row">
                    <NumIndex index={idx + 1} />
                    <span style={{ fontSize: '0.85rem', color: 'var(--ink)' }}>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <div className="section-eyebrow">Scene 11 · Hypothetical Demonstration</div>
                  <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Article 12 Drinking Water Vote Lab</h3>
                </div>
                <span className="badge badge-proposed">Simulation Only</span>
              </div>
              <p className="field-hint" style={{ margin: 0 }}>
                Test how Article 12 validates an <strong>Ordinary Development Resolution (&gt;50% simple majority)</strong>
                {' '}versus a <strong>Constitutional Amendment (≥66.7% / two-thirds majority)</strong> on clean drinking water.
              </p>

              <div className="tabs-row" role="group" aria-label="Resolution type">
                <button
                  type="button"
                  className={`tab-pill ${motionMode === 'ordinary' ? 'active' : ''}`}
                  onClick={() => setMotionMode('ordinary')}
                >
                  Ordinary Decision (&gt;50%)
                </button>
                <button
                  type="button"
                  className={`tab-pill ${motionMode === 'amendment' ? 'active' : ''}`}
                  onClick={() => setMotionMode('amendment')}
                >
                  Amendment (2/3 · 66.7%)
                </button>
              </div>

              <div className="consti-sim-sliders">
                <label className="consti-slider-row">
                  <span>
                    Adult Voters Present (18+): <strong>{presentAdults}</strong>
                  </span>
                  <input
                    type="range"
                    min={20}
                    max={200}
                    value={presentAdults}
                    onChange={(e) => {
                      const nextP = Number(e.target.value)
                      setPresentAdults(nextP)
                      if (yesVotes > nextP) setYesVotes(nextP)
                      if (noVotes > nextP - Math.min(yesVotes, nextP)) {
                        setNoVotes(Math.max(0, nextP - Math.min(yesVotes, nextP)))
                      }
                    }}
                  />
                </label>

                <label className="consti-slider-row">
                  <span>
                    Votes in Favour (Yes): <strong>{yesVotes}</strong> ({(yesShare * 100).toFixed(1)}%)
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={presentAdults}
                    value={yesVotes}
                    onChange={(e) => {
                      const nextY = Number(e.target.value)
                      setYesVotes(nextY)
                      if (nextY + noVotes > presentAdults) {
                        setNoVotes(Math.max(0, presentAdults - nextY))
                      }
                    }}
                  />
                </label>

                <label className="consti-slider-row">
                  <span>
                    Opposed (No): <strong>{noVotes}</strong> · Abstain: <strong>{abstainVotes}</strong>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={Math.max(0, presentAdults - yesVotes)}
                    value={noVotes}
                    onChange={(e) => setNoVotes(Number(e.target.value))}
                  />
                </label>
              </div>

              <div className="consti-vote-result">
                <div className="consti-vote-bar">
                  <div
                    className="consti-vote-fill"
                    style={{
                      width: `${Math.min(100, Math.round(yesShare * 100))}%`,
                      background: passed ? '#177847' : '#8a3428',
                    }}
                  />
                  <div
                    className="consti-threshold-pin"
                    style={{ left: `${(requiredRatio * 100).toFixed(1)}%` }}
                    title="Required approval threshold"
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <span className="field-hint">
                    Threshold needed: <strong>{(requiredRatio * 100).toFixed(1)}%</strong> ({Math.ceil(presentAdults * requiredRatio + (motionMode === 'ordinary' && (presentAdults * 0.5) % 1 === 0 ? 1 : 0))} votes)
                  </span>
                  <span className={`badge ${passed ? 'badge-verified' : 'badge-proposed'}`}>
                    {passed ? 'Resolution Passed · Minutes Recorded' : 'Threshold Not Reached'}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: 12-Scene Documentary & Master AI Video Production Prompt */}
      {activeTab === 'documentary' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
          <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="section-header">
              <div>
                <div className="section-eyebrow">Master AI Video Production Workflow</div>
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                  {DOCUMENTARY_META.title}: {DOCUMENTARY_META.subtitle}
                </h2>
              </div>
              <button
                type="button"
                className={`btn btn-sm ${copiedId === 'master' ? 'btn-success-state' : 'btn-cta'}`}
                onClick={() => copyPrompt('master', MASTER_VIDEO_PROMPT, 'Master AI Video Prompt')}
              >
                {copiedId === 'master' ? (
                  <span className="btn-success-inner">
                    <Icon name="check" size={14} /> Copied Full Prompt
                  </span>
                ) : (
                  <>
                    <Icon name="download" size={14} /> Copy Master Video Prompt
                  </>
                )}
              </button>
            </div>

            <pre className="consti-prompt-box">{MASTER_VIDEO_PROMPT}</pre>
          </section>

          <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div className="section-eyebrow">Complete 20-Minute Script &amp; Shot Breakdown</div>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>12 Documentary Scenes (00:00 – 20:00)</h2>
            </div>

            <div className="grid-2">
              {DOCUMENTARY_SCENES.map((scene) => {
                const scenePromptText = `${scene.title} (${scene.timestamp})\nFocus: ${scene.focusPoints.join(' ')}\nVisual Cue: ${scene.aiVisualCue}${scene.narrationHi ? `\nHindi Narration: ${scene.narrationHi}` : ''}`
                const isCopied = copiedId === `scene-${scene.sceneNum}`
                return (
                  <article key={scene.sceneNum} className="consti-scene-card">
                    <div className="consti-scene-top">
                      <span className="badge badge-approved">{scene.timestamp}</span>
                      <button
                        type="button"
                        className={`btn btn-sm ${isCopied ? 'btn-success-state' : 'btn-secondary'}`}
                        style={{ minHeight: 30, fontSize: '0.74rem' }}
                        onClick={() =>
                          copyPrompt(`scene-${scene.sceneNum}`, scenePromptText, `Scene ${scene.sceneNum} prompt`)
                        }
                      >
                        {isCopied ? (
                          <span className="btn-success-inner">
                            <Icon name="check" size={12} /> Copied
                          </span>
                        ) : (
                          'Copy Scene'
                        )}
                      </button>
                    </div>
                    <h3 style={{ margin: 0, fontSize: '1rem' }}>{scene.title}</h3>
                    <ul className="consti-scene-list">
                      {scene.focusPoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                    {scene.narrationHi && (
                      <blockquote className="consti-hi-quote">
                        <span className="consti-quote-tag">Hindi Narration</span>
                        <p>{scene.narrationHi}</p>
                      </blockquote>
                    )}
                    {scene.note && <div className="consti-scene-note">{scene.note}</div>}
                    <div className="consti-visual-cue">
                      <strong>Camera &amp; Graphics:</strong> {scene.aiVisualCue}
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          {/* Closing Message Box */}
          <section className="card consti-closing-card">
            <div className="section-eyebrow" style={{ color: '#B8964F' }}>
              Documentary Closing Screen
            </div>
            <blockquote className="consti-closing-quote">“{DOCUMENTARY_META.closingQuote}”</blockquote>
            <div className="consti-closing-signs">
              <strong>{DOCUMENTARY_META.title}</strong>
              <span>{DOCUMENTARY_META.motto}</span>
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: Special Graphics & Animation Designs */}
      {activeTab === 'graphics' && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <div className="section-eyebrow">16:9 Production Visual Identity</div>
            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
              Special Motion Graphics &amp; Documentary Visual System
            </h2>
          </div>

          <div className="grid-2">
            {GRAPHIC_SPECS.map((g, i) => (
              <div key={g.id} className="consti-graphic-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <NumIndex index={i + 1} />
                    <strong>{g.title}</strong>
                  </span>
                  <span className="badge badge-estimated">{g.reference}</span>
                </div>
                <div className="consti-palette-line">{g.palette}</div>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                  {g.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 5: Constitutional & Legal Review Matrix */}
      {activeTab === 'legal' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
          <div className="consti-caution-box is-critical" role="alert">
            <Icon name="warn" size={20} />
            <div>
              <strong>Essential Legal Revision Advisory:</strong> The proposed document&apos;s punishment table and public
              crime register require thorough revision to uphold constitutional due process, privacy rights, and human
              dignity. A community may adopt voluntary civic bylaws, but cannot impose criminal penalties or displace
              police, magistrates, or statutory courts.
            </div>
          </div>

          <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div className="section-eyebrow">Comparative Legal Assessment</div>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                Constitutional Provisions Requiring Statutory Alignment
              </h2>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table className="consti-legal-table">
                <thead>
                  <tr>
                    <th>Document Provision</th>
                    <th>Status</th>
                    <th>Important Legal Consideration</th>
                  </tr>
                </thead>
                <tbody>
                  {LEGAL_REVIEW_MATRIX.map((row) => (
                    <tr key={row.id}>
                      <td>
                        <strong>{row.provision}</strong>
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            row.severity === 'critical'
                              ? 'badge-proposed'
                              : row.severity === 'statutory'
                                ? 'badge-estimated'
                                : 'badge-approved'
                          }`}
                        >
                          {row.severity === 'critical'
                            ? 'Critical Revision'
                            : row.severity === 'statutory'
                              ? 'Statutory Floor'
                              : 'Alignment Needed'}
                        </span>
                      </td>
                      <td>{row.consideration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="grid-3">
            {[
              {
                title: 'Constitution of India',
                sub: 'Fundamental Rights & Fifth Schedule',
                desc: 'All community charters remain subordinate to Part III Fundamental Rights, criminal justice statutes, and Scheduled Area constitutional protections.',
              },
              {
                title: 'PESA Act, 1996',
                sub: 'Panchayats (Extension to Scheduled Areas)',
                desc: 'Recognizes Gram Sabha authority in Scheduled Areas over customary resources, minor forest produce, local disputes, and village development plans.',
              },
              {
                title: 'Forest Rights Act, 2006',
                sub: 'Scheduled Tribes & Other Traditional Forest Dwellers',
                desc: 'Empowers Koya and Adivasi Gram Sabhas with legal community forest resource rights, conservation duties, and livelihood stewardship.',
              },
            ].map((statute) => (
              <div key={statute.title} className="kpi-card">
                <div className="section-eyebrow">{statute.sub}</div>
                <strong style={{ fontSize: '1rem' }}>{statute.title}</strong>
                <p className="field-hint" style={{ margin: 0, lineHeight: 1.5 }}>{statute.desc}</p>
              </div>
            ))}
          </section>
        </div>
      )}
    </div>
  )
}
