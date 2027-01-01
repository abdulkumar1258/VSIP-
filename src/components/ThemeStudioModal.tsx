import React from 'react'
import { Icon, VsipSmileBadge } from './Icons'
import {
  COLOUR_PRESETS,
  DEFAULT_APPEARANCE,
  LETTER_STYLES,
  type AppearanceConfig,
  type CornerStyleId,
  type DesignStyleId,
  type LetterSpacingId,
  type MotionStyleId,
} from '../data/themePresets'

interface ThemeStudioModalProps {
  open: boolean
  onClose: () => void
  config: AppearanceConfig
  onChange: (next: AppearanceConfig) => void
  dark: boolean
  onToggleDark: () => void
  largeText: boolean
  onToggleLargeText: () => void
  onOpenPresentation?: () => void
}

export function ThemeStudioModal({
  open,
  onClose,
  config,
  onChange,
  dark,
  onToggleDark,
  largeText,
  onToggleLargeText,
  onOpenPresentation,
}: ThemeStudioModalProps) {
  if (!open) return null

  const update = (patch: Partial<AppearanceConfig>) => {
    onChange({ ...config, ...patch })
  }

  return (
    <div
      className="theme-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="OS Colour, Letter Style and Design Customiser"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="theme-modal-panel">
        <div className="mac-chrome-bar" aria-hidden="true">
          <span className="mac-chrome-left">
            <span className="mac-dots">
              <span className="mac-dot mac-dot-close" />
              <span className="mac-dot mac-dot-min" />
              <span className="mac-dot mac-dot-max" />
            </span>
            <span className="mac-title">system.preferences / appearance-studio</span>
          </span>
          <span className="mac-status">Live Edit · Check System</span>
        </div>

        <div className="theme-modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <VsipSmileBadge size={40} />
            <div>
              <h2 style={{ margin: 0, fontSize: '1.18rem', letterSpacing: '-0.02em' }}>
                Theme, Letter Style &amp; OS Design Customiser
              </h2>
              <p className="field-hint" style={{ margin: '2px 0 0' }}>
                Pick multi-choice colour themes, edit custom hex colours, choose letter typography, and check OS UI options.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close Appearance Studio"
          >
            <Icon name="close" size={17} />
          </button>
        </div>

        <div className="theme-modal-body">
          {/* 1. Multiple-Choice Colour Theme Presets */}
          <section className="studio-opt-section">
            <div className="studio-opt-header">
              <div>
                <div className="section-eyebrow" style={{ marginBottom: 2 }}>
                  01 · Multiple Choice Colour Themes
                </div>
                <strong style={{ fontSize: '0.94rem' }}>Select a Curated Palette (60 · 30 · 10)</strong>
              </div>
              <span className="badge badge-approved">
                Active: {config.presetId === 'custom' ? 'Custom Edited' : COLOUR_PRESETS.find((p) => p.id === config.presetId)?.name}
              </span>
            </div>

            <div className="preset-choice-grid">
              {COLOUR_PRESETS.map((p) => {
                const selected = config.presetId === p.id
                const swatches = dark
                  ? [p.darkBg, p.darkPrimary, p.darkAccent]
                  : [p.lightBg, p.lightPrimary, p.lightAccent]
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={selected}
                    className={`choice-tile ${selected ? 'checked' : ''}`}
                    onClick={() =>
                      update({
                        presetId: p.id,
                        customBg: p.lightBg,
                        customPrimary: p.lightPrimary,
                        customAccent: p.lightAccent,
                      })
                    }
                  >
                    <div className="choice-tile-top">
                      <span className="swatch-trio" aria-hidden="true">
                        {swatches.map((hex, i) => (
                          <span key={i} className="swatch-dot" style={{ background: hex }} />
                        ))}
                      </span>
                      <span className={`check-pill ${selected ? 'on' : ''}`} aria-hidden="true">
                        {selected ? <Icon name="check" size={12} /> : null}
                      </span>
                    </div>
                    <strong style={{ fontSize: '0.84rem' }}>{p.name}</strong>
                    <span className="field-hint" style={{ fontSize: '0.72rem' }}>{p.tagline}</span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* 2. Custom Colour Editor ("Costume & Edit") */}
          <section className="studio-opt-section">
            <div className="studio-opt-header">
              <div>
                <div className="section-eyebrow" style={{ marginBottom: 2 }}>
                  02 · Custom Colour Editor
                </div>
                <strong style={{ fontSize: '0.94rem' }}>Edit Brand, CTA &amp; Canvas Colours Directly</strong>
              </div>
              {config.presetId === 'custom' && (
                <span className="badge badge-verified">
                  <Icon name="check" size={12} /> Custom Active
                </span>
              )}
            </div>

            <div className="grid-3">
              {[
                {
                  key: 'customPrimary' as const,
                  label: 'Brand / 30% Colour',
                  val: config.customPrimary,
                  hint: 'Headers, primary tabs, active pills',
                },
                {
                  key: 'customAccent' as const,
                  label: 'CTA / 10% Colour',
                  val: config.customAccent,
                  hint: 'Action buttons, sun glow, highlights',
                },
                {
                  key: 'customBg' as const,
                  label: 'Surface / 60% Tint',
                  val: config.customBg,
                  hint: 'Daylight ambient canvas ground',
                },
              ].map((item) => (
                <label key={item.key} className="custom-colour-box">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{item.label}</span>
                    <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                      {item.val.toUpperCase()}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <input
                      type="color"
                      value={item.val}
                      aria-label={item.label}
                      className="colour-well"
                      onChange={(e) =>
                        update({
                          presetId: 'custom',
                          [item.key]: e.target.value,
                        })
                      }
                    />
                    <input
                      type="text"
                      value={item.val}
                      aria-label={`${item.label} hex`}
                      className="input mono"
                      style={{ minHeight: 34, padding: '4px 9px', fontSize: '0.78rem' }}
                      onChange={(e) => {
                        const v = e.target.value
                        if (/^#[0-9a-fA-F]{6}$/.test(v)) {
                          update({ presetId: 'custom', [item.key]: v })
                        } else {
                          update({ [item.key]: v })
                        }
                      }}
                    />
                  </div>
                  <span className="field-hint">{item.hint}</span>
                </label>
              ))}
            </div>
          </section>

          {/* 3. Letter & Type Style Design */}
          <section className="studio-opt-section">
            <div className="studio-opt-header">
              <div>
                <div className="section-eyebrow" style={{ marginBottom: 2 }}>
                  03 · Letters &amp; Typography Style
                </div>
                <strong style={{ fontSize: '0.94rem' }}>Choose Letter Typeface &amp; Tracking</strong>
              </div>
              <div className="tabs-row" role="group" aria-label="Letter spacing">
                {(
                  [
                    ['tight', 'Crisp'],
                    ['balanced', 'Balanced'],
                    ['airy', 'Airy'],
                  ] as [LetterSpacingId, string][]
                ).map(([id, lbl]) => (
                  <button
                    key={id}
                    type="button"
                    className={`tab-pill ${config.letterSpacing === id ? 'active' : ''}`}
                    onClick={() => update({ letterSpacing: id })}
                  >
                    {config.letterSpacing === id ? '✓ ' : ''}
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-2">
              {LETTER_STYLES.map((ls) => {
                const selected = config.letterStyle === ls.id
                return (
                  <button
                    key={ls.id}
                    type="button"
                    aria-pressed={selected}
                    className={`choice-tile ${selected ? 'checked' : ''}`}
                    onClick={() => update({ letterStyle: ls.id })}
                  >
                    <div className="choice-tile-top">
                      <span
                        className="letter-specimen"
                        style={{ fontFamily: ls.fontStack }}
                      >
                        {ls.sample}
                      </span>
                      <span className={`check-pill ${selected ? 'on' : ''}`} aria-hidden="true">
                        {selected ? <Icon name="check" size={12} /> : null}
                      </span>
                    </div>
                    <strong style={{ fontSize: '0.84rem' }}>{ls.name}</strong>
                    <span className="field-hint" style={{ fontSize: '0.73rem' }}>{ls.desc}</span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* 4. Aesthetic Design Style, Motion & Box Corners */}
          <section className="grid-3">
            <div className="studio-sub-card">
              <div className="section-eyebrow" style={{ marginBottom: 8 }}>UI Aesthetic Style</div>
              <div style={{ display: 'grid', gap: 6 }}>
                {(
                  [
                    ['os-glass', 'macOS OS Glass', 'Frosted blur & hairline rims'],
                    ['classic', 'Classic Editorial', 'Crisp paper & solid frames'],
                    ['vibrant', 'Premium Vibrant', 'Richer depth & vivid glow'],
                  ] as [DesignStyleId, string, string][]
                ).map(([id, title, sub]) => {
                  const active = config.designStyle === id
                  return (
                    <button
                      key={id}
                      type="button"
                      className={`check-row-btn ${active ? 'checked' : ''}`}
                      onClick={() => update({ designStyle: id })}
                    >
                      <span className={`check-box-square ${active ? 'on' : ''}`}>
                        {active && <Icon name="check" size={12} />}
                      </span>
                      <span>
                        <strong style={{ display: 'block', fontSize: '0.8rem' }}>{title}</strong>
                        <span className="field-hint" style={{ fontSize: '0.7rem' }}>{sub}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="studio-sub-card">
              <div className="section-eyebrow" style={{ marginBottom: 8 }}>Motion UI/UX Style</div>
              <div style={{ display: 'grid', gap: 6 }}>
                {(
                  [
                    ['spring', 'Fluid Spring', 'MacBook staggered box lift'],
                    ['crisp', 'Crisp Instant', 'Snappy zero-lag response'],
                    ['calm', 'Gentle Calm', 'Soft slow transitions'],
                  ] as [MotionStyleId, string, string][]
                ).map(([id, title, sub]) => {
                  const active = config.motionStyle === id
                  return (
                    <button
                      key={id}
                      type="button"
                      className={`check-row-btn ${active ? 'checked' : ''}`}
                      onClick={() => update({ motionStyle: id })}
                    >
                      <span className={`check-box-square ${active ? 'on' : ''}`}>
                        {active && <Icon name="check" size={12} />}
                      </span>
                      <span>
                        <strong style={{ display: 'block', fontSize: '0.8rem' }}>{title}</strong>
                        <span className="field-hint" style={{ fontSize: '0.7rem' }}>{sub}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="studio-sub-card">
              <div className="section-eyebrow" style={{ marginBottom: 8 }}>Box Corner Shape</div>
              <div style={{ display: 'grid', gap: 6 }}>
                {(
                  [
                    ['pill', 'MacBook Soft (24px)', 'Modern rounded squircle boxes'],
                    ['classic', 'Classic OS (14px)', 'Balanced timeless corners'],
                    ['sharp', 'Precision Edge (8px)', 'Architectural grid geometry'],
                  ] as [CornerStyleId, string, string][]
                ).map(([id, title, sub]) => {
                  const active = config.cornerStyle === id
                  return (
                    <button
                      key={id}
                      type="button"
                      className={`check-row-btn ${active ? 'checked' : ''}`}
                      onClick={() => update({ cornerStyle: id })}
                    >
                      <span className={`check-box-square ${active ? 'on' : ''}`}>
                        {active && <Icon name="check" size={12} />}
                      </span>
                      <span>
                        <strong style={{ display: 'block', fontSize: '0.8rem' }}>{title}</strong>
                        <span className="field-hint" style={{ fontSize: '0.7rem' }}>{sub}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </section>

          {/* 5. Interactive Option Check System */}
          <section className="studio-opt-section">
            <div className="studio-opt-header">
              <div>
                <div className="section-eyebrow" style={{ marginBottom: 2 }}>
                  04 · Edit &amp; Check Option System
                </div>
                <strong style={{ fontSize: '0.94rem' }}>Toggle Interface Elements &amp; Readability</strong>
              </div>
            </div>

            <div className="grid-2">
              {[
                {
                  label: 'Window Chrome Dots & Header Bars',
                  desc: 'Show MacBook traffic-light dots on showcase cards',
                  checked: config.showChromeDots,
                  toggle: () => update({ showChromeDots: !config.showChromeDots }),
                },
                {
                  label: 'Floating macOS Bottom Dock',
                  desc: 'Quick-launch bottom pill dock on wide screens',
                  checked: config.showDock,
                  toggle: () => update({ showDock: !config.showDock }),
                },
                {
                  label: 'Warm Civic Smile Identity',
                  desc: 'Display friendly Finder-inspired Smile badges & greetings',
                  checked: config.showSmile,
                  toggle: () => update({ showSmile: !config.showSmile }),
                },
                {
                  label: 'High-Contrast Crisp Borders',
                  desc: 'Stronger border lines and heightened ink contrast',
                  checked: config.highContrast,
                  toggle: () => update({ highContrast: !config.highContrast }),
                },
                {
                  label: 'Dark Midnight Mode',
                  desc: 'Switch between luminous Daylight and Space Midnight',
                  checked: dark,
                  toggle: onToggleDark,
                },
                {
                  label: 'Large Elder-Friendly Text (A+)',
                  desc: 'Boost interface font scale by 13% everywhere',
                  checked: largeText,
                  toggle: onToggleLargeText,
                },
              ].map((chk) => (
                <button
                  key={chk.label}
                  type="button"
                  role="checkbox"
                  aria-checked={chk.checked}
                  className={`check-row-btn ${chk.checked ? 'checked' : ''}`}
                  onClick={chk.toggle}
                >
                  <span className={`check-box-square ${chk.checked ? 'on' : ''}`}>
                    {chk.checked && <Icon name="check" size={12} />}
                  </span>
                  <span>
                    <strong style={{ display: 'block', fontSize: '0.82rem' }}>{chk.label}</strong>
                    <span className="field-hint" style={{ fontSize: '0.72rem' }}>{chk.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="theme-modal-foot">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => onChange(DEFAULT_APPEARANCE)}
            >
              Reset to VSIP Classic
            </button>
            {onOpenPresentation && (
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={onOpenPresentation}
              >
                <Icon name="book" size={14} /> View 16:9 Theme Board
              </button>
            )}
          </div>
          <button type="button" className="btn btn-sm btn-cta" onClick={onClose}>
            <Icon name="check" size={15} /> Apply &amp; Done
          </button>
        </div>
      </div>
    </div>
  )
}
