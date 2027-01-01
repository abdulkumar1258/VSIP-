import React, { useState } from 'react'
import { Icon } from './Icons'
import {
  CHARTER_SECTIONS,
  INITIAL_MEETINGS,
  ROLES,
  type AuditEntry,
  type RoleDef,
  type RoleId,
} from '../data/villageData'

interface GovernanceAndOfficeProps {
  roleId: RoleId
  onChangeRole: (id: RoleId) => void
  auditLog: AuditEntry[]
  onAudit: (action: string) => void
}

export function GovernanceAndOffice({
  roleId,
  onChangeRole,
  auditLog,
  onAudit,
}: GovernanceAndOfficeProps) {
  const [tab, setTab] = useState<'charter' | 'office' | 'audit' | 'auth' | 'blueprint'>('charter')
  const [authMethod, setAuthMethod] = useState<'phone' | 'email' | 'google'>('phone')
  const [privacyConsent, setPrivacyConsent] = useState(true)

  const currentRole: RoleDef = ROLES.find((r) => r.id === roleId) || ROLES[0]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <div className="section-eyebrow">
            <Icon name="shield" size={14} /> Democratic Governance, Charter &amp; Security
          </div>
          <h1 className="section-title">Society Office &amp; Village Constitution</h1>
          <p className="section-desc">
            Role-based access controls, tamper-evident audit logs, community charter aligned with Indian law, and DPDP Rules 2025 privacy safeguards.
          </p>
        </div>
      </div>

      <div className="tabs-row">
        {[
          ['charter', 'Village Charter (13 Clauses)'],
          ['office', 'Role Matrix & Meetings'],
          ['audit', `Audit Log (${auditLog.length})`],
          ['auth', 'Login Flow Preview'],
          ['blueprint', 'Architecture & Roadmap'],
        ].map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            className={`tab-pill ${tab === k ? 'active' : ''}`}
            onClick={() => setTab(k as typeof tab)}
          >
            {lbl}
          </button>
        ))}
      </div>

      {/* TAB 1: VILLAGE CONSTITUTION / COMMUNITY CHARTER */}
      {tab === 'charter' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="callout callout-warn">
            <Icon name="warn" size={18} />
            <div>
              <strong>Legal Status Notice (Draft Charter v0.9):</strong> This proposed Village Constitution is a <strong>voluntary community charter</strong>. It remains strictly subject to the Constitution of India, applicable Central and Odisha state laws, and statutory Panchayati Raj / Gram Sabha institutions. It cannot override law.
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="mac-chrome-bar is-inset" aria-hidden="true">
              <span className="mac-chrome-left">
                <span className="mac-dots">
                  <span className="mac-dot mac-dot-close" />
                  <span className="mac-dot mac-dot-min" />
                  <span className="mac-dot mac-dot-max" />
                </span>
                <span className="mac-title">charter.constitution.v09</span>
              </span>
              <span className="mac-status">{CHARTER_SECTIONS.length} Clauses</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Proposed Community Charter Sections</h2>
              <span className="mono badge badge-proposed">Draft v0.9 · Pending Legal Review</span>
            </div>
            <div className="grid-2">
              {CHARTER_SECTIONS.map((sec) => (
                <div key={sec.id} className="card-alt" style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
                    <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--primary)' }}>
                      {sec.num}
                    </span>
                    <strong style={{ fontSize: '0.9rem' }}>{sec.title}</strong>
                  </div>
                  <p className="field-hint" style={{ margin: '6px 0 0', fontSize: '0.82rem' }}>{sec.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ROLE MATRIX & MEETINGS */}
      {tab === 'office' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="mac-chrome-bar is-inset" aria-hidden="true">
              <span className="mac-chrome-left">
                <span className="mac-dots">
                  <span className="mac-dot mac-dot-close" />
                  <span className="mac-dot mac-dot-min" />
                  <span className="mac-dot mac-dot-max" />
                </span>
                <span className="mac-title">rbac.permissions — {currentRole.name}</span>
              </span>
              <span className="mac-status">10 Roles</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Role-Based Access Control (10 Roles)</h2>
                <p className="field-hint" style={{ margin: '4px 0 0' }}>
                  Active preview role: <strong>{currentRole.name}</strong> — click any row to simulate its permissions across the app.
                </p>
              </div>
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Role</th>
                    <th>Summary Access</th>
                    <th>Issues</th>
                    <th>Meetings</th>
                    <th>Finance</th>
                    <th>Projects</th>
                    <th>Audit</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {ROLES.map((r) => (
                    <tr
                      key={r.id}
                      style={{ background: r.id === roleId ? 'var(--primary-soft)' : undefined }}
                    >
                      <td><strong>{r.name}</strong></td>
                      <td style={{ maxWidth: 260, fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{r.access}</td>
                      <td>{r.canSubmitIssue ? '✓' : '—'}</td>
                      <td>{r.canManageMeetings ? '✓' : '—'}</td>
                      <td>{r.canRecordFinance ? '✓' : '—'}</td>
                      <td>{r.canManageProjects ? '✓' : '—'}</td>
                      <td>{r.canAudit ? '✓' : '—'}</td>
                      <td>
                        <button
                          type="button"
                          className={`btn btn-sm ${r.id === roleId ? 'btn-primary' : 'btn-secondary'}`}
                          onClick={() => {
                            onChangeRole(r.id)
                            onAudit(`Switched role preview to ${r.name}`)
                          }}
                        >
                          {r.id === roleId ? 'Active' : 'Preview'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Meetings, Agendas &amp; Minutes</h2>
            <div className="grid-3">
              {INITIAL_MEETINGS.map((m) => (
                <div key={m.id} className="card-alt" style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)', display: 'grid', gap: 6 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>{m.id}</span>
                    <span className="badge badge-approved">{m.status}</span>
                  </div>
                  <strong style={{ fontSize: '0.9rem' }}>{m.title}</strong>
                  <div className="field-hint">{m.date} · {m.venue}</div>
                  <p className="field-hint" style={{ margin: 0 }}>{m.agenda}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AUDIT LOG */}
      {tab === 'audit' && (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="mac-chrome-bar is-inset" aria-hidden="true">
            <span className="mac-chrome-left">
              <span className="mac-dots">
                <span className="mac-dot mac-dot-close" />
                <span className="mac-dot mac-dot-min" />
                <span className="mac-dot mac-dot-max" />
              </span>
              <span className="mac-title">audit.ledger — append-only</span>
            </span>
            <span className="mac-status">{auditLog.length} Entries</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Tamper-Evident Audit Trail (Session Log)</h2>
              <p className="field-hint" style={{ margin: '4px 0 0' }}>
                Records every administrative, planning, role-switch, and scenario action during this session. Production requires append-only server audit storage.
              </p>
            </div>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => window.print()}>
              <Icon name="print" size={14} /> Print Audit Log
            </button>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Event ID</th>
                  <th>Timestamp</th>
                  <th>Actor</th>
                  <th>Action Recorded</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {auditLog.map((e) => (
                  <tr key={e.id}>
                    <td className="mono">{e.id}</td>
                    <td className="mono" style={{ whiteSpace: 'nowrap' }}>{e.time}</td>
                    <td>{e.actor}</td>
                    <td>{e.action}</td>
                    <td>
                      <span className={`badge ${e.status === 'Verified' ? 'badge-verified' : e.status === 'Pending Review' ? 'badge-proposed' : 'badge-estimated'}`}>
                        {e.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: LOGIN FLOW DESIGN PREVIEW & PRIVACY */}
      {tab === 'auth' && (
        <div className="grid-split">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Authentication &amp; Registration Preview</h2>
              <span className="badge badge-proposed">UI Preview Only</span>
            </div>
            <div className="callout callout-blue">
              <Icon name="lock" size={16} />
              <div>
                <strong>Design Preview Only:</strong> This screen does <strong>not</strong> authenticate users, send OTPs, or store passwords. Production will integrate Google Cloud Identity Platform (Phone OTP, Email/Password, Federated Google Sign-In &amp; MFA for Treasurer/Admin).
              </div>
            </div>

            <div className="tabs-row">
              {([['phone', 'Mobile OTP'], ['email', 'Email & Password'], ['google', 'Google Sign-In']] as const).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  className={`tab-pill ${authMethod === k ? 'active' : ''}`}
                  onClick={() => setAuthMethod(k)}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="card-alt" style={{ padding: 16, borderRadius: 12, border: '1px solid var(--border)', display: 'grid', gap: 12 }}>
              {authMethod === 'phone' && (
                <div className="field">
                  <label className="field-label" htmlFor="prev-phone">Indian Mobile Number (Disabled in Preview)</label>
                  <input id="prev-phone" className="input mono" placeholder="+91 9XXXX XXXXX" disabled />
                </div>
              )}
              {authMethod === 'email' && (
                <>
                  <div className="field">
                    <label className="field-label" htmlFor="prev-email">Email Address</label>
                    <input id="prev-email" className="input" placeholder="resident@example.com" disabled />
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="prev-pass">Password (Never Stored Raw)</label>
                    <input id="prev-pass" type="password" className="input" placeholder="••••••••••••" disabled />
                  </div>
                </>
              )}
              {authMethod === 'google' && (
                <p className="field-hint" style={{ margin: 0 }}>
                  Uses standard OAuth 2.0 federated sign-in via Identity Platform with optional hardware/app MFA for privileged roles.
                </p>
              )}
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onAudit('Previewed authentication flow (no credentials submitted)')}
              >
                Simulate Safe Session Check (Preview)
              </button>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Privacy &amp; DPDP Rules 2025 Center</h2>
            <p className="field-hint" style={{ margin: 0 }}>
              DPDP Rules (notified 13 Nov 2025) guide clear notices, consent, security safeguards, and deletion rights. Confirm commencement dates with legal counsel before production.
            </p>
            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: '0.84rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={privacyConsent}
                onChange={(e) => setPrivacyConsent(e.target.checked)}
                style={{ marginTop: 4 }}
              />
              <span>
                <strong>Local Demo Consent:</strong> Allow saving my non-sensitive UI preferences (theme, language, calculator inputs) locally in browser storage only.
              </span>
            </label>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.82rem', color: 'var(--ink-secondary)', display: 'grid', gap: 6 }}>
              <li>Never commit or paste private API keys into frontend code.</li>
              <li>Store server credentials in Secret Manager; enforce least-privilege IAM.</li>
              <li>Keep Aadhaar, medical, and personal bank info off public dashboards.</li>
              <li>Provide resident data export and account-deletion workflows.</li>
            </ul>
          </div>
        </div>
      )}

      {/* TAB 5: ARCHITECTURE & ROADMAP */}
      {tab === 'blueprint' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Recommended Production Architecture</h2>
            <svg viewBox="0 0 820 210" style={{ width: '100%', height: 'auto', background: 'var(--surface-alt)', borderRadius: 12, border: '1px solid var(--border)' }} role="img" aria-label="VSIP Society recommended cloud architecture diagram">
              {[
                { x: 24, y: 65, w: 135, h: 80, t: 'Web & Mobile', s: 'React / Android', c: '#14452f' },
                { x: 190, y: 65, w: 140, h: 80, t: 'Identity Platform', s: 'OTP · Email · MFA', c: '#235a7d' },
                { x: 362, y: 65, w: 140, h: 80, t: 'FastAPI (Cloud Run)', s: 'RBAC · Rules · Audit', c: '#14452f' },
                { x: 534, y: 24, w: 130, h: 66, t: 'Cloud SQL', s: 'PostgreSQL Ledger', c: '#2d6a4f' },
                { x: 534, y: 118, w: 130, h: 66, t: 'Cloud Storage', s: 'Evidence & Docs', c: '#2d6a4f' },
                { x: 690, y: 65, w: 108, h: 80, t: 'GIS / 3D', s: 'Surveyed Layers', c: '#235a7d' },
              ].map((b) => (
                <g key={b.t}>
                  <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="12" fill={b.c} />
                  <text x={b.x + b.w / 2} y={b.y + b.h / 2 - 4} textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">{b.t}</text>
                  <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 14} textAnchor="middle" fill="rgba(255,255,255,0.82)" fontSize="10">{b.s}</text>
                </g>
              ))}
              <path d="M159 105h31M330 105h32M502 90l32-30M502 120l32 30M664 105h26" stroke="var(--ink-muted)" strokeWidth="2" />
            </svg>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Phased Development Roadmap</h2>
            <div className="grid-3">
              {[
                ['M1 · Foundation', 'Login, registration, village profile, roles, multilingual UI (EN/HI/OR), dashboard.'],
                ['M2 · VSIP Finance', 'Calculator, household records, receipts, dual-auth ledger, legal compliance review.'],
                ['M3 · Village Dev', 'Surveys, problem reporting, 11-stage project workflow, scheme portals, KPI charts.'],
                ['M4 · Sector Modules', 'Agriculture, education, healthcare, environment, water, SHGs & employment.'],
                ['M5 · 3D & GIS', 'Surveyed village boundary, DEM terrain, placement tools, scenario comparisons.'],
                ['M6 · Intelligence', 'Audited AI analysis, multi-village admin, notifications, verified market-data feeds.'],
              ].map(([m, d]) => (
                <div key={m} className="card-alt" style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)' }}>
                  <strong style={{ fontSize: '0.88rem', color: 'var(--primary)' }}>{m}</strong>
                  <p className="field-hint" style={{ margin: '6px 0 0' }}>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
