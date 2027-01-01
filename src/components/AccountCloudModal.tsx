import React, { useState } from 'react'
import { Icon, VsipSmileBadge } from './Icons'

export interface UserCloudProfile {
  signedIn: boolean
  name: string
  email: string
  provider: 'Email' | 'Google'
  driveConnected: boolean
  oneDriveConnected: boolean
  iCloudAllowed: boolean
}

interface AccountCloudModalProps {
  open: boolean
  onClose: () => void
  profile: UserCloudProfile
  onChangeProfile: (next: UserCloudProfile) => void
  onAudit: (action: string) => void
}

export function AccountCloudModal({
  open,
  onClose,
  profile,
  onChangeProfile,
  onAudit,
}: AccountCloudModalProps) {
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'reset'>('login')
  const [emailInput, setEmailInput] = useState(profile.email || 'citizen@villagesip.org')
  const [nameInput, setNameInput] = useState(profile.name || 'Ajit Kumar Kabasi')
  const [passwordInput, setPasswordInput] = useState('')
  const [statusMsg, setStatusMsg] = useState('')

  if (!open) return null

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!emailInput.trim()) return
    if (authMode === 'reset') {
      setStatusMsg(`Password recovery instructions preview queued for ${emailInput}.`)
      onAudit(`Requested password recovery preview for ${emailInput}`)
      return
    }
    onChangeProfile({
      ...profile,
      signedIn: true,
      name: nameInput.trim() || 'Village Member',
      email: emailInput.trim(),
      provider: 'Email',
    })
    setStatusMsg(`Signed in cleanly as ${emailInput.trim()} (Local session preview).`)
    onAudit(`Signed in with Email preview (${emailInput.trim()})`)
    setPasswordInput('')
  }

  const handleGoogleDemo = () => {
    onChangeProfile({
      ...profile,
      signedIn: true,
      name: 'Ajit Kumar Kabasi (Google)',
      email: 'ajitkumarkabasi05@gmail.com',
      provider: 'Google',
    })
    setStatusMsg('Connected Google Sign-In profile preview with explicit local consent.')
    onAudit('Authenticated with Google Sign-In preview')
  }

  const handleDisconnectDelete = () => {
    onChangeProfile({
      signedIn: false,
      name: 'Guest Explorer',
      email: '',
      provider: 'Email',
      driveConnected: false,
      oneDriveConnected: false,
      iCloudAllowed: false,
    })
    setStatusMsg('All cloud connectors disconnected and local profile state cleared.')
    onAudit('Disconnected cloud drives and deleted local account session')
  }

  return (
    <div
      className="theme-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Account Login and Cloud Connections"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="theme-modal-panel" style={{ maxWidth: 740 }}>
        <div className="mac-chrome-bar" aria-hidden="true">
          <span className="mac-chrome-left">
            <span className="mac-dots">
              <span className="mac-dot mac-dot-close" />
              <span className="mac-dot mac-dot-min" />
              <span className="mac-dot mac-dot-max" />
            </span>
            <span className="mac-title">account.security / cloud-permissions</span>
          </span>
          <span className="mac-status">Consent-First Privacy</span>
        </div>

        <div className="theme-modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <VsipSmileBadge size={38} />
            <div>
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>
                Account Access &amp; User-Controlled Cloud Storage
              </h2>
              <p className="field-hint" style={{ margin: '2px 0 0' }}>
                Zero unauthorized file scanning: personal cloud drives are linked only when you grant explicit per-provider permission.
              </p>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close Account Modal">
            <Icon name="close" size={16} />
          </button>
        </div>

        <div className="theme-modal-body" style={{ display: 'grid', gap: 14 }}>
          {statusMsg && (
            <div className="callout callout-blue" style={{ padding: '10px 12px' }}>
              <Icon name="info" size={16} />
              <span>{statusMsg}</span>
            </div>
          )}

          {/* Account Status Card */}
          <section className="studio-opt-section">
            <div className="studio-opt-header">
              <div>
                <div className="section-eyebrow">01 · Identity &amp; Authentication</div>
                <strong>
                  {profile.signedIn ? `${profile.name} (${profile.provider})` : 'Not Signed In (Guest Mode)'}
                </strong>
                {profile.email && <div className="field-hint">{profile.email}</div>}
              </div>
              <span className={`badge ${profile.signedIn ? 'badge-verified' : 'badge-proposed'}`}>
                {profile.signedIn ? 'Session Active' : 'Guest'}
              </span>
            </div>

            {!profile.signedIn ? (
              <>
                <div className="tabs-row" style={{ marginBottom: 10 }}>
                  {(
                    [
                      ['login', 'Email Login'],
                      ['register', 'Register Account'],
                      ['reset', 'Password Recovery'],
                    ] as const
                  ).map(([id, lbl]) => (
                    <button
                      key={id}
                      type="button"
                      className={`tab-pill ${authMode === id ? 'active' : ''}`}
                      onClick={() => setAuthMode(id)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleAuthSubmit} style={{ display: 'grid', gap: 10 }}>
                  {authMode === 'register' && (
                    <input
                      type="text"
                      className="input"
                      placeholder="Full Name"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                    />
                  )}
                  <input
                    type="email"
                    className="input"
                    required
                    placeholder="Email address"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                  />
                  {authMode !== 'reset' && (
                    <input
                      type="password"
                      className="input"
                      required
                      placeholder="Password (local session preview)"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                    />
                  )}
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button type="submit" className="btn btn-sm btn-primary">
                      {authMode === 'login'
                        ? 'Sign In with Email'
                        : authMode === 'register'
                          ? 'Create Account'
                          : 'Send Recovery Link'}
                    </button>
                    <button type="button" className="btn btn-sm btn-secondary" onClick={handleGoogleDemo}>
                      Continue with Google
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() =>
                    onChangeProfile({ ...profile, signedIn: false })
                  }
                >
                  Sign Out
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={handleDisconnectDelete}
                >
                  <Icon name="trash" size={14} /> Disconnect &amp; Delete Local Data
                </button>
              </div>
            )}
          </section>

          {/* Optional Cloud Storage Authorization Toggles */}
          <section className="studio-opt-section">
            <div className="section-eyebrow" style={{ marginBottom: 4 }}>
              02 · Optional User-Controlled Cloud Storage Permissions
            </div>
            <p className="field-hint" style={{ margin: '0 0 10px' }}>
              Connect only specific scoped folders (for village blueprints &amp; audit exports) via official OAuth APIs when deployed.
            </p>
            <div style={{ display: 'grid', gap: 8 }}>
              {[
                {
                  key: 'driveConnected' as const,
                  title: 'Google Drive (Optional Scoped App Folder)',
                  desc: 'Requires explicit Google OAuth drive.file consent; never accesses private personal files.',
                  val: profile.driveConnected,
                },
                {
                  key: 'oneDriveConnected' as const,
                  title: 'Microsoft OneDrive (Optional Blueprint Sync)',
                  desc: 'Uses Microsoft Graph Files.Selected permission strictly when authorized by user.',
                  val: profile.oneDriveConnected,
                },
                {
                  key: 'iCloudAllowed' as const,
                  title: 'Apple iCloud Drive (Supported Platforms Only)',
                  desc: 'Enabled solely where official CloudKit / Safari file-picker APIs are supported.',
                  val: profile.iCloudAllowed,
                },
              ].map((c) => (
                <button
                  key={c.key}
                  type="button"
                  role="checkbox"
                  aria-checked={c.val}
                  className={`check-row-btn ${c.val ? 'checked' : ''}`}
                  onClick={() => {
                    const nextVal = !c.val
                    onChangeProfile({ ...profile, [c.key]: nextVal })
                    onAudit(`${nextVal ? 'Authorized' : 'Revoked'} ${c.title} permission toggle`)
                  }}
                >
                  <span className={`check-box-square ${c.val ? 'on' : ''}`}>
                    {c.val && <Icon name="check" size={12} />}
                  </span>
                  <span style={{ flex: 1, textAlign: 'left' }}>
                    <strong style={{ display: 'block', fontSize: '0.83rem' }}>{c.title}</strong>
                    <span className="field-hint" style={{ fontSize: '0.73rem' }}>{c.desc}</span>
                  </span>
                  <span className={`badge ${c.val ? 'badge-verified' : 'badge-proposed'}`}>
                    {c.val ? 'Permitted' : 'Off'}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="theme-modal-foot">
          <span className="field-hint">DPDP Act 2023 &amp; explicit-consent aligned</span>
          <button type="button" className="btn btn-sm btn-cta" onClick={onClose}>
            <Icon name="check" size={14} /> Done
          </button>
        </div>
      </div>
    </div>
  )
}
