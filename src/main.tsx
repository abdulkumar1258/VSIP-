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
import { ThemeStudioModal } from './components/ThemeStudioModal'
import { ThemePresentation } from './components/ThemePresentation'
import {
  VillageConstitutionView,
  type ConstitutionTabId,
} from './components/VillageConstitutionView'
import { BlackMatrixLab } from './components/BlackMatrixLab'
import { VillageDevelopmentPlan } from './components/VillageDevelopmentPlan'
import { SmartVillage3D } from './components/SmartVillage3D'
import { PeopleAndProgramsView } from './components/PeopleAndProgramsView'
import {
  AccountCloudModal,
  type UserCloudProfile,
} from './components/AccountCloudModal'
import {
  applyAppearanceToDom,
  loadAppearance,
  saveAppearance,
  type AppearanceConfig,
} from './data/themePresets'

const VALID_PAGES: PageId[] = [
  'overview',
  'blackmatrix',
  'development',
  'studio3d',
  'programs',
  'vsip',
  'projects',
  'schemes',
  'sectors',
  'governance',
  'analytics',
  'presentation',
  'constitution',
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
  const [themeOpen, setThemeOpen] = useState(false)
  const [appearance, setAppearance] = useState<AppearanceConfig>(loadAppearance)
  const [projects, setProjects] = useState<VillageProject[]>(INITIAL_PROJECTS)
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(INITIAL_AUDIT_LOG)
  const [vsipParams, setVsipParams] = useState<VsipParams>(DEFAULT_VSIP)
  const [constitutionTab, setConstitutionTab] = useState<ConstitutionTabId>('parts')
  const [studioMode, setStudioMode] = useState<'threejs' | 'planner'>('threejs')
  const [accountOpen, setAccountOpen] = useState(false)
  const [showSplash, setShowSplash] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return false
    }
    return true
  })
  const [userProfile, setUserProfile] = useState<UserCloudProfile>(() => {
    try {
      const raw = localStorage.getItem('vsip.account.profile')
      if (raw) return JSON.parse(raw) as UserCloudProfile
    } catch {}
    return {
      signedIn: false,
      name: 'Guest Explorer',
      email: '',
      provider: 'Email',
      driveConnected: false,
      oneDriveConnected: false,
      iCloudAllowed: false,
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('vsip.account.profile', JSON.stringify(userProfile))
    } catch {}
  }, [userProfile])

  useEffect(() => {
    if (!showSplash) return
    const timer = window.setTimeout(() => setShowSplash(false), 1100)
    return () => window.clearTimeout(timer)
  }, [showSplash])

  const [checkedConstitutionIds, setCheckedConstitutionIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('vsip.constitution.checks')
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string')
      }
    } catch {}
    return []
  })

  const toggleConstitutionCheck = (id: string) => {
    setCheckedConstitutionIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      try {
        localStorage.setItem('vsip.constitution.checks', JSON.stringify(next))
      } catch {}
      return next
    })
  }

  const t = TRANSLATIONS[lang]
  const activeRole = ROLES.find((r) => r.id === roleId) || ROLES[0]

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
    try {
      localStorage.setItem('vsip.theme', dark ? 'dark' : 'light')
    } catch {}
  }, [dark])

  useEffect(() => {
    applyAppearanceToDom(appearance, dark)
    saveAppearance(appearance)
  }, [appearance, dark])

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

  useEffect(() => {
    const root = document.getElementById('main-content')
    if (!root) return

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const boxes = Array.from(
      root.querySelectorAll<HTMLElement>('.card, .kpi-card, .num-control-box, .studio-viewport'),
    )

    boxes.forEach((el, idx) => {
      el.classList.remove('mac-reveal-in', 'mac-reveal-pending')
      el.style.setProperty('--mac-delay', `${(idx % 6) * 48}ms`)
    })

    if (reduced || typeof IntersectionObserver === 'undefined') {
      boxes.forEach((el) => el.classList.add('mac-reveal-in'))
      return
    }

    const vh = window.innerHeight || 900
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement
            target.classList.remove('mac-reveal-pending')
            target.classList.add('mac-reveal-in')
            observer.unobserve(target)
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -18px 0px' },
    )

    boxes.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < vh * 0.96) {
        el.classList.add('mac-reveal-in')
      } else {
        el.classList.add('mac-reveal-pending')
        observer.observe(el)
      }
    })

    // Safety sweep in case dynamically mounted sub-elements remain pending
    const safetyTimer = window.setTimeout(() => {
      boxes.forEach((el) => {
        if (el.classList.contains('mac-reveal-pending')) {
          const rect = el.getBoundingClientRect()
          if (rect.top < window.innerHeight + 60) {
            el.classList.remove('mac-reveal-pending')
            el.classList.add('mac-reveal-in')
          }
        }
      })
    }, 650)

    let rafId = 0
    const handlePointerMove = (e: PointerEvent) => {
      const box = (e.target as HTMLElement | null)?.closest<HTMLElement>('.card, .kpi-card')
      if (!box) return
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const rect = box.getBoundingClientRect()
        box.style.setProperty('--box-mx', `${Math.round(e.clientX - rect.left)}px`)
        box.style.setProperty('--box-my', `${Math.round(e.clientY - rect.top)}px`)
      })
    }

    root.addEventListener('pointermove', handlePointerMove, { passive: true })

    return () => {
      observer.disconnect()
      window.clearTimeout(safetyTimer)
      root.removeEventListener('pointermove', handlePointerMove)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [page])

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
    { id: 'blackmatrix', label: t.nav.blackmatrix, icon: 'chart' },
    { id: 'development', label: t.nav.development, icon: 'landmark' },
    { id: 'studio3d', label: t.nav.studio3d, icon: 'cube' },
    { id: 'programs', label: t.nav.programs, icon: 'users' },
    { id: 'vsip', label: t.nav.vsip, icon: 'wallet' },
    { id: 'projects', label: t.nav.projects, icon: 'folder' },
    { id: 'schemes', label: t.nav.schemes, icon: 'layers' },
    { id: 'governance', label: t.nav.governance, icon: 'shield' },
    { id: 'constitution', label: t.nav.constitution, icon: 'book' },
    { id: 'analytics', label: t.nav.analytics, icon: 'spark' },
    { id: 'presentation', label: t.nav.presentation, icon: 'palette' },
  ]

  return (
    <div className="app-shell">
      {showSplash && (
        <div className="sip-splash-overlay" role="status" aria-label="Loading VILLAGE SIP SYSTEM">
          <div className="sip-splash-card">
            <VsipLogo size={54} />
            <div className="mono sip-splash-eyebrow">SMART VILLAGE COMMAND &amp; INVESTMENT WORKSPACE</div>
            <h2>VILLAGE SIP SYSTEM</h2>
            <p>Plan Better. Build Smarter. Empower Every Village.</p>
            <button
              type="button"
              className="btn btn-sm btn-cta"
              onClick={() => setShowSplash(false)}
            >
              Enter Platform
            </button>
          </div>
        </div>
      )}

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
              className={`icon-btn ${themeOpen ? 'active' : ''}`}
              title="Customise colours, letters & OS design style"
              aria-label="Open Theme and Letter Customiser"
              onClick={() => setThemeOpen(true)}
            >
              <Icon name="palette" size={16} />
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
              className={`icon-btn ${userProfile.signedIn ? 'active' : ''}`}
              title="Account Login & Cloud Connections"
              aria-label="Open Account and Cloud Connections"
              onClick={() => setAccountOpen(true)}
            >
              <Icon name="users" size={16} />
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
        <div key={page} className="page-stage">
          {page === 'overview' && (
            <HeroOverview
              t={t}
              projects={projects}
              vsipParams={vsipParams}
              appearance={appearance}
              onChangeAppearance={setAppearance}
              onOpenThemeStudio={() => setThemeOpen(true)}
              onNavigate={navigate}
              onOpenAssistant={() => setAssistantOpen(true)}
              checkedConstitutionIds={checkedConstitutionIds}
              onToggleConstitutionCheck={toggleConstitutionCheck}
              onOpenConstitutionTab={(tab) => {
                setConstitutionTab(tab)
                navigate('constitution')
              }}
            />
          )}
          {page === 'blackmatrix' && <BlackMatrixLab />}
          {page === 'development' && (
            <VillageDevelopmentPlan
              onOpen3D={() => navigate('studio3d')}
              onOpenBlackMatrix={() => navigate('blackmatrix')}
            />
          )}
          {page === 'programs' && <PeopleAndProgramsView onAudit={addAudit} />}
          {page === 'studio3d' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="tabs-row">
                <button
                  type="button"
                  className={`tab-pill ${studioMode === 'threejs' ? 'active' : ''}`}
                  onClick={() => setStudioMode('threejs')}
                >
                  80-House Three.js Holographic Village
                </button>
                <button
                  type="button"
                  className={`tab-pill ${studioMode === 'planner' ? 'active' : ''}`}
                  onClick={() => setStudioMode('planner')}
                >
                  Editable GIS Layer Planner
                </button>
              </div>
              {studioMode === 'threejs' ? (
                <SmartVillage3D onAudit={addAudit} />
              ) : (
                <VillageStudio3D
                  onAudit={addAudit}
                  canEdit={activeRole.canManageProjects || activeRole.canConfigureVillage}
                />
              )}
            </div>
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
          {page === 'presentation' && (
            <ThemePresentation
              appearance={appearance}
              dark={dark}
              onApplyVariant={(variant) => {
                if (variant === 'light') {
                  setDark(false)
                  setAppearance((a) => ({
                    ...a,
                    presetId: 'burgundy-gold',
                    designStyle: 'classic',
                    customBg: '#F5EFE0',
                    customPrimary: '#6E2C2C',
                    customAccent: '#B8964F',
                  }))
                } else if (variant === 'dark') {
                  setDark(true)
                  setAppearance((a) => ({
                    ...a,
                    presetId: 'vintage-olive',
                    designStyle: 'classic',
                  }))
                } else {
                  setDark(false)
                  setAppearance((a) => ({
                    ...a,
                    presetId: 'vintage-olive',
                    designStyle: 'classic',
                    customBg: '#F5EFE0',
                    customPrimary: '#4A5240',
                    customAccent: '#6E2C2C',
                  }))
                }
              }}
              onApplyFont={(letterStyle) =>
                setAppearance((prev) => ({
                  ...prev,
                  letterStyle,
                }))
              }
            />
          )}
          {page === 'constitution' && (
            <VillageConstitutionView
              key={constitutionTab}
              initialTab={constitutionTab}
              checkedModules={checkedConstitutionIds}
              onToggleModule={toggleConstitutionCheck}
              onAudit={addAudit}
            />
          )}
        </div>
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
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)' }}>
              THE FUTURE OF INDIA BEGINS WITH THE DEVELOPMENT OF ITS VILLAGES — VILLAGE SIP SYSTEM: Plan Better. Build Smarter. Empower Every Village.
            </div>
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

      {/* Floating macOS Dock */}
      <div className="mac-dock-wrap no-print">
        <nav className="mac-dock" aria-label="Quick module dock">
          {navItems.map((item) => {
            const isActive = page === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`mac-dock-item ${isActive ? 'active' : ''}`}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => navigate(item.id)}
              >
                <Icon name={item.icon} size={18} />
                <span className="mac-dock-label">{item.label}</span>
                {isActive && <span className="mac-dock-dot" aria-hidden="true" />}
              </button>
            )
          })}
          <span className="mac-dock-sep" aria-hidden="true" />
          <button
            type="button"
            className={`mac-dock-item ${themeOpen ? 'active' : ''}`}
            aria-label="Theme & Letters"
            onClick={() => setThemeOpen(true)}
          >
            <Icon name="palette" size={18} />
            <span className="mac-dock-label">Theme &amp; Letters</span>
          </button>
          <button
            type="button"
            className="mac-dock-item"
            aria-label={dark ? 'Light Mode' : 'Dark Mode'}
            onClick={() => setDark((v) => !v)}
          >
            <Icon name={dark ? 'sun' : 'moon'} size={18} />
            <span className="mac-dock-label">{dark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          <button
            type="button"
            className="mac-dock-item cta-assistant"
            aria-label={t.assistantBtn}
            onClick={() => setAssistantOpen(true)}
          >
            <Icon name="smile" size={18} />
            <span className="mac-dock-label">{t.assistantBtn}</span>
          </button>
        </nav>
      </div>

      {/* Appearance & Customisation Modal */}
      <ThemeStudioModal
        open={themeOpen}
        onClose={() => setThemeOpen(false)}
        config={appearance}
        onChange={setAppearance}
        dark={dark}
        onToggleDark={() => setDark((v) => !v)}
        largeText={largeText}
        onToggleLargeText={() => setLargeText((v) => !v)}
        onOpenPresentation={() => {
          setThemeOpen(false)
          navigate('presentation')
        }}
      />

      {/* Account & Cloud Permissions Modal */}
      <AccountCloudModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        profile={userProfile}
        onChangeProfile={setUserProfile}
        onAudit={addAudit}
      />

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
