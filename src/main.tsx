import '@fontsource-variable/inter'
import '@fontsource-variable/geist-mono'
import './styles/theme.css'

import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { LANG_LABELS, TRANSLATIONS, type Lang } from './i18n'
import {
  INITIAL_AUDIT_LOG,
  INITIAL_PROJECTS,
  PROJECT_WORKFLOW_STAGES,
  ROLES,
  type AuditEntry,
  type RoleId,
  type VillageProject,
} from './data/villageData'
import { Icon, VsipLogo } from './components/Icons'
import { HeroOverview, type PageId } from './components/HeroOverview'
import { VillageStudio3D } from './components/VillageStudio3D'
import { VsipCalculator, type VsipParams } from './components/VsipCalculator'
import { ProjectsView } from './components/ProjectsView'
import { SchemesAndIntelligence } from './components/SchemesAndIntelligence'
import { SectorsView } from './components/SectorsView'
import { GovernanceAndOffice } from './components/GovernanceAndOffice'
import { AnalyticsView } from './components/AnalyticsView'
import { AssistantPanel } from './components/AssistantPanel'

const VALID_PAGES: PageId[] = [
  'overview',
  'studio3d',
  'vsip',
  'projects',
  'schemes',
  'sectors',
  'governance',
  'analytics',
]

function readHashPage(): PageId {
  const h = window.location.hash.slice(1) as PageId
  return VALID_PAGES.includes(h) ? h : 'overview'
}

const DEFAULT_VSIP: VsipParams = {
  households: 50,
  perHousehold: 1000,
  frequency: 'monthly',
  years: 20,
  annualIncreasePct: 0,
  hardshipExemptCount: 0,
}

function App() {
  const [page, setPage] = useState<PageId>(readHashPage)
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('vsip.lang') as Lang | null
      if (saved && saved in TRANSLATIONS) return saved
    } catch {}
    return 'en'
  })
  const [dark, setDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('vsip.theme') === 'dark'
    } catch {
      return false
    }
  })
  const [largeText, setLargeText] = useState<boolean>(() => {
    try {
      return localStorage.getItem('vsip.scale') === 'large'
    } catch {
      return false
    }
  })
  const [roleId, setRoleId] = useState<RoleId>('coordinator')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [projects, setProjects] = useState<VillageProject[]>(INITIAL_PROJECTS)
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(INITIAL_AUDIT_LOG)
  const [vsipParams, setVsipParams] = useState<VsipParams>(DEFAULT_VSIP)

  const t = TRANSLATIONS[lang]
  const activeRole = ROLES.find((r) => r.id === roleId) || ROLES[0]

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
    try {
      localStorage.setItem('vsip.theme', dark ? 'dark' : 'light')
    } catch {}
  }, [dark])

  useEffect(() => {
    document.documentElement.setAttribute('data-scale', largeText ? 'large' : 'normal')
    try {
      localStorage.setItem('vsip.scale', largeText ? 'large' : 'normal')
    } catch {}
  }, [largeText])

  useEffect(() => {
    try {
      localStorage.setItem('vsip.lang', lang)
    } catch {}
  }, [lang])

  useEffect(() => {
    const onHash = () => setPage(readHashPage())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const navigate = (next: PageId) => {
    setPage(next)
    setMobileMenu(false)
    window.location.hash = next
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const addAudit = (action: string) => {
    const now = new Date()
    const time = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`
    setAuditLog((prev) => [
      {
        id: `AUD-${105 + prev.length}`,
        time,
        actor: `${activeRole.name} (Preview)`,
        action,
        status: 'Recorded',
      },
      ...prev,
    ])
  }

  const handleAddProject = (p: VillageProject) => {
    setProjects((prev) => [p, ...prev])
    addAudit(`Submitted village problem report ${p.id}: "${p.name}"`)
  }

  const handleAdvanceStage = (id: string) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== id || p.stageIndex >= PROJECT_WORKFLOW_STAGES.length - 1) return p
        const nextStage = p.stageIndex + 1
        addAudit(`Advanced ${p.id} to Stage ${nextStage + 1}: ${PROJECT_WORKFLOW_STAGES[nextStage]}`)
        return { ...p, stageIndex: nextStage }
      }),
    )
  }

  const navItems: { id: PageId; label: string; icon: React.ComponentProps<typeof Icon>['name'] }[] = [
    { id: 'overview', label: t.nav.overview, icon: 'home' },
    { id: 'studio3d', label: t.nav.studio3d, icon: 'cube' },
    { id: 'vsip', label: t.nav.vsip, icon: 'wallet' },
    { id: 'projects', label: t.nav.projects, icon: 'folder' },
    { id: 'schemes', label: t.nav.schemes, icon: 'landmark' },
    { id: 'sectors', label: t.nav.sectors, icon: 'layers' },
    { id: 'governance', label: t.nav.governance, icon: 'shield' },
    { id: 'analytics', label: t.nav.analytics, icon: 'chart' },
  ]

  return (
    <div className="app-shell">
      {/* Honest Independent Platform Banner */}
      <div className="notice-bar">
        <span>
          <strong>{t.noticePrefix}</strong> {t.noticeText}
        </span>
      </div>

      {/* Sticky Header */}
      <header className="site-header">
        <div className="header-inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => navigate('overview')}
            aria-label="VSIP Society home"
          >
            <VsipLogo size={34} />
            <div className="brand-text">
              <span className="brand-title">{t.appName}</span>
              <span className="brand-sub">Smart Village Platform</span>
            </div>
          </button>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${page === item.id ? 'active' : ''}`}
                aria-current={page === item.id ? 'page' : undefined}
                onClick={() => navigate(item.id)}
              >
                <Icon name={item.icon} size={15} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="header-controls">
            <select
              className="control-select hide-xs"
              value={roleId}
              aria-label="Preview user role"
              onChange={(e) => {
                const next = e.target.value as RoleId
                setRoleId(next)
                const roleName = ROLES.find((r) => r.id === next)?.name ?? next
                addAudit(`Switched role preview to ${roleName}`)
              }}
            >
              {ROLES.map((r) => (
                <option key={r.id} value={r.id}>
                  Role: {r.name}
                </option>
              ))}
            </select>

            <select
              className="control-select"
              value={lang}
              aria-label="Select language"
              onChange={(e) => setLang(e.target.value as Lang)}
            >
              {(Object.keys(LANG_LABELS) as Lang[]).map((code) => (
                <option key={code} value={code}>
                  {LANG_LABELS[code]}
                </option>
              ))}
            </select>

            <button
              type="button"
              className={`icon-btn ${largeText ? 'active' : ''}`}
              title="Toggle larger text for readability"
              aria-label="Toggle large text"
              aria-pressed={largeText}
              onClick={() => setLargeText((v) => !v)}
            >
              A+
            </button>

            <button
              type="button"
              className="icon-btn"
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label="Toggle color theme"
              onClick={() => setDark((v) => !v)}
            >
              <Icon name={dark ? 'sun' : 'moon'} size={16} />
            </button>

            <button
              type="button"
              className="assistant-trigger"
              onClick={() => setAssistantOpen(true)}
            >
              <Icon name="spark" size={15} />
              <span>{t.assistantBtn}</span>
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenu}
              onClick={() => setMobileMenu((v) => !v)}
            >
              <Icon name={mobileMenu ? 'close' : 'menu'} size={18} />
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="mobile-drawer">
            <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${page === item.id ? 'active' : ''}`}
                  onClick={() => navigate(item.id)}
                >
                  <Icon name={item.icon} size={16} />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
            <div className="mobile-drawer-controls">
              <select
                className="control-select"
                value={roleId}
                aria-label="Preview role mobile"
                onChange={(e) => setRoleId(e.target.value as RoleId)}
              >
                {ROLES.map((r) => (
                  <option key={r.id} value={r.id}>
                    Role: {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="main-content" id="main-content">
        {page === 'overview' && (
          <HeroOverview
            t={t}
            projects={projects}
            vsipParams={vsipParams}
            onNavigate={navigate}
            onOpenAssistant={() => setAssistantOpen(true)}
          />
        )}
        {page === 'studio3d' && (
          <VillageStudio3D
            onAudit={addAudit}
            canEdit={activeRole.canManageProjects || activeRole.canConfigureVillage}
          />
        )}
        {page === 'vsip' && (
          <VsipCalculator
            params={vsipParams}
            onChangeParams={setVsipParams}
            canRecordFinance={activeRole.canRecordFinance}
            onAudit={addAudit}
          />
        )}
        {page === 'projects' && (
          <ProjectsView
            projects={projects}
            onAddProject={handleAddProject}
            onAdvanceStage={handleAdvanceStage}
            canSubmit={activeRole.canSubmitIssue}
            canManage={activeRole.canManageProjects}
          />
        )}
        {page === 'schemes' && <SchemesAndIntelligence />}
        {page === 'sectors' && <SectorsView />}
        {page === 'governance' && (
          <GovernanceAndOffice
            roleId={roleId}
            onChangeRole={setRoleId}
            auditLog={auditLog}
            onAudit={addAudit}
          />
        )}
        {page === 'analytics' && <AnalyticsView projects={projects} vsipParams={vsipParams} />}
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <VsipLogo size={30} />
              <div>
                <strong style={{ display: 'block', fontSize: '0.96rem' }}>{t.appName}</strong>
                <span className="field-hint">{t.mission}</span>
              </div>
            </div>
            <p className="field-hint" style={{ margin: 0, maxWidth: '58ch' }}>
              {t.footerDisclaimer}
            </p>
            <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--ink-muted)' }}>
              {t.founderLabel}
            </div>
          </div>

          <div className="footer-links">
            <strong style={{ color: 'var(--ink)', fontSize: '0.84rem' }}>Platform Modules</strong>
            {navItems.slice(0, 4).map((item) => (
              <button key={item.id} type="button" onClick={() => navigate(item.id)}>
                {item.label}
              </button>
            ))}
          </div>

          <div className="footer-links">
            <strong style={{ color: 'var(--ink)', fontSize: '0.84rem' }}>Governance &amp; Sectors</strong>
            {navItems.slice(4).map((item) => (
              <button key={item.id} type="button" onClick={() => navigate(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Assistant Drawer */}
      <AssistantPanel
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        projects={projects}
        vsipParams={vsipParams}
      />
    </div>
  )
}

const rootEl = document.getElementById('root')
if (rootEl) createRoot(rootEl).render(<App />)
