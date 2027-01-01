import React, { useState } from 'react'
import { Icon } from './Icons'
import type { AppearanceConfig } from '../data/themePresets'

interface ThemePresentationProps {
  appearance: AppearanceConfig
  dark: boolean
  onApplyVariant: (variant: 'light' | 'dark' | 'vintage') => void
  onApplyFont: (letterStyle: AppearanceConfig['letterStyle']) => void
}

const UPPER = 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z'
const LOWER = 'a b c d e f g h i j k l m n o p q r s t u v w x y z'

const PALETTE = [
  { name: 'Ivory', hex: '#F5EFE0', role: 'Warm Paper Ground', ink: '#2B2B2B' },
  { name: 'Sand', hex: '#D8C3A5', role: 'Beige Card & Tint', ink: '#2B2B2B' },
  { name: 'Deep Olive', hex: '#4A5240', role: 'Vintage Heritage', ink: '#F5EFE0' },
  { name: 'Burgundy', hex: '#6E2C2C', role: 'Wax-Seal Primary CTA', ink: '#F5EFE0' },
  { name: 'Antique Gold', hex: '#B8964F', role: 'Hairlines & Dark Ink', ink: '#2B2B2B' },
  { name: 'Charcoal', hex: '#2B2B2B', role: 'Classic Ink & Dark Base', ink: '#F5EFE0' },
]

const FONT_SPECIMENS: {
  id: string
  num: string
  styleLabel: string
  fontName: string
  fontFamily: string
  applyId: AppearanceConfig['letterStyle']
  note: string
  letterCaseClass?: string
}[] = [
  {
    id: 'freeman',
    num: '01',
    styleLabel: 'Bold Poster Style',
    fontName: 'Freeman',
    fontFamily: "'Freeman', sans-serif",
    applyId: 'freeman',
    note: 'Commanding display weight for architectural headers & placards',
  },
  {
    id: 'playfair',
    num: '02',
    styleLabel: 'Elegant Serif',
    fontName: 'Playfair Display',
    fontFamily: "'Playfair Display', Georgia, serif",
    applyId: 'classic',
    note: 'High-contrast editorial numerals, charters & classic titles',
  },
  {
    id: 'great-vibes',
    num: '03',
    styleLabel: 'Flowing Script',
    fontName: 'Great Vibes',
    fontFamily: "'Great Vibes', cursive",
    applyId: 'classic',
    note: 'Calligraphic flourish for heritage seals, monograms & accents',
  },
  {
    id: 'poppins',
    num: '04',
    styleLabel: 'Clean Modern',
    fontName: 'Poppins',
    fontFamily: "'Poppins', sans-serif",
    applyId: 'poppins',
    note: 'Balanced geometric clarity for UI controls, body copy & tables',
  },
]

interface MacVariant {
  id: 'light' | 'dark' | 'vintage'
  title: string
  subtitle: string
  screenBg: string
  cardBg: string
  ink: string
  mutedInk: string
  accent: string
  buttonBg: string
  buttonInk: string
  borderColor: string
  wallpaperType: 'ivory' | 'charcoal' | 'olive'
}

const MACBOOK_VARIANTS: MacVariant[] = [
  {
    id: 'light',
    title: 'Light — Ivory & Charcoal',
    subtitle: 'Ivory #F5EFE0 background · Charcoal #2B2B2B text',
    screenBg: '#F5EFE0',
    cardBg: '#EFE5CE',
    ink: '#2B2B2B',
    mutedInk: '#595349',
    accent: '#B8964F',
    buttonBg: '#6E2C2C',
    buttonInk: '#F5EFE0',
    borderColor: '#B8964F',
    wallpaperType: 'ivory',
  },
  {
    id: 'dark',
    title: 'Dark — Charcoal & Gold',
    subtitle: 'Charcoal #2B2B2B background · Antique Gold #B8964F text',
    screenBg: '#2B2B2B',
    cardBg: '#343330',
    ink: '#B8964F',
    mutedInk: '#D8C3A5',
    accent: '#B8964F',
    buttonBg: '#B8964F',
    buttonInk: '#2B2B2B',
    borderColor: 'rgba(184, 150, 79, 0.55)',
    wallpaperType: 'charcoal',
  },
  {
    id: 'vintage',
    title: 'Vintage — Olive & Cream',
    subtitle: 'Deep Olive #4A5240 background · Cream #F5EFE0 text',
    screenBg: '#4A5240',
    cardBg: '#3E4535',
    ink: '#F5EFE0',
    mutedInk: '#D8C3A5',
    accent: '#B8964F',
    buttonBg: '#6E2C2C',
    buttonInk: '#F5EFE0',
    borderColor: 'rgba(184, 150, 79, 0.65)',
    wallpaperType: 'olive',
  },
]

function WallpaperPattern({ variant }: { variant: 'ivory' | 'charcoal' | 'olive' }) {
  const bg =
    variant === 'ivory'
      ? 'linear-gradient(135deg, #F5EFE0 0%, #D8C3A5 100%)'
      : variant === 'charcoal'
      ? 'linear-gradient(135deg, #2B2B2B 0%, #1E1E1D 100%)'
      : 'linear-gradient(135deg, #4A5240 0%, #373D2F 100%)'
  const stroke = variant === 'ivory' ? '#B8964F' : variant === 'charcoal' ? '#B8964F' : '#D8C3A5'
  const accentStroke = variant === 'charcoal' ? '#6E2C2C' : '#B8964F'

  return (
    <div className="heritage-wallpaper" style={{ background: bg }} aria-hidden="true">
      <svg viewBox="0 0 240 135" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke={stroke} strokeOpacity="0.28" strokeWidth="0.9">
          <circle cx="120" cy="67.5" r="54" />
          <circle cx="120" cy="67.5" r="40" strokeDasharray="3 3" />
          <path d="M24 20 H216 V115 H24 Z" />
          <path d="M120 10 L176 67.5 L120 125 L64 67.5 Z" stroke={accentStroke} strokeOpacity="0.32" />
          <path d="M68 67.5 C88 40, 152 40, 172 67.5 C152 95, 88 95, 68 67.5 Z" />
        </g>
      </svg>
    </div>
  )
}

export function ThemePresentation({
  appearance,
  dark,
  onApplyVariant,
  onApplyFont,
}: ThemePresentationProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null)
  const [layoutMode, setLayoutMode] = useState<'board169' | 'detailed'>('board169')
  const [activePreviewMac, setActivePreviewMac] = useState<'light' | 'dark' | 'vintage'>('light')

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard?.writeText(hex)
    } catch {}
    setCopiedHex(hex)
    window.setTimeout(() => setCopiedHex(null), 1500)
  }

  return (
    <div className="heritage-page-wrap">
      {/* Top Toolbar above the 16:9 Presentation */}
      <div className="section-header" style={{ marginBottom: 4 }}>
        <div>
          <div className="section-eyebrow">
            <Icon name="palette" size={14} /> Classic Editorial UI Brand System
          </div>
          <h1 className="section-title">Heritage Ivory, Olive, Burgundy &amp; Gold Presentation</h1>
          <p className="section-desc">
            16:9 curated theme board showcasing warm ivory paper texture, 6-colour palette swatches, full A–Z / a–z alphabets in 4 fonts, and 3 Apple MacBook UI editions.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="tabs-row" role="group" aria-label="Presentation aspect layout">
            <button
              type="button"
              className={`tab-pill ${layoutMode === 'board169' ? 'active' : ''}`}
              onClick={() => setLayoutMode('board169')}
            >
              16:9 Presentation Board
            </button>
            <button
              type="button"
              className={`tab-pill ${layoutMode === 'detailed' ? 'active' : ''}`}
              onClick={() => setLayoutMode('detailed')}
            >
              Expanded Study
            </button>
          </div>
          <button type="button" className="btn btn-sm btn-secondary no-print" onClick={() => window.print()}>
            <Icon name="print" size={14} /> Print / PDF Board
          </button>
        </div>
      </div>

      {/* Main Warm Ivory Paper Presentation Sheet */}
      <article
        className={`heritage-board ${layoutMode === 'board169' ? 'is-16-9' : 'is-detailed'}`}
        aria-label="16:9 Classic Heritage UI Theme Presentation Board"
      >
        {/* Subtle Vintage Corner Ornaments & Thin Gold Inner Frame */}
        <div className="heritage-inner-frame" aria-hidden="true">
          <span className="heritage-corner tl" />
          <span className="heritage-corner tr" />
          <span className="heritage-corner bl" />
          <span className="heritage-corner br" />
        </div>

        {/* Title Plaque */}
        <header className="heritage-header">
          <div className="heritage-kicker">VSIP SOCIETY · CLASSIC AESTHETIC EDITION</div>
          <h2 className="heritage-main-title">Ivory, Olive &amp; Antique Gold</h2>
          <p className="heritage-script-sub">Timeless Editorial UI Theme Presentation</p>
          <div className="heritage-gold-rule" aria-hidden="true">
            <span />
            <em />
            <span />
          </div>
        </header>

        {/* SECTION 01: COLOUR PALETTE SWATCHES WITH HEX CODES */}
        <section className="heritage-section" aria-label="Colour Palette">
          <div className="heritage-sec-head">
            <span className="heritage-sec-num">01</span>
            <h3 className="heritage-sec-title">Curated Colour Palette</h3>
            <span className="heritage-sec-hint">Click any swatch to copy hex code</span>
          </div>

          <div className="heritage-swatch-grid">
            {PALETTE.map((c) => (
              <button
                key={c.hex}
                type="button"
                className="heritage-swatch-card"
                onClick={() => copyHex(c.hex)}
                aria-label={`${c.name} ${c.hex} — click to copy`}
              >
                <div className="heritage-swatch-chip" style={{ background: c.hex, color: c.ink }}>
                  <span className="heritage-swatch-ring" />
                  {copiedHex === c.hex && <span className="heritage-copied-badge">Copied</span>}
                </div>
                <div className="heritage-swatch-meta">
                  <strong>{c.name}</strong>
                  <span className="heritage-hex">{c.hex}</span>
                  <small>{c.role}</small>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* SECTION 02: TYPOGRAPHY (FULL A–Z & a–z IN 4 STYLES) */}
        <section className="heritage-section" aria-label="Typography Specimens">
          <div className="heritage-sec-head">
            <span className="heritage-sec-num">02</span>
            <h3 className="heritage-sec-title">Typography — Full Alphabet A–Z &amp; a–z</h3>
            <span className="heritage-sec-hint">4 classic &amp; modern pairings · Click to apply to UI</span>
          </div>

          <div className="heritage-type-grid">
            {FONT_SPECIMENS.map((f) => {
              const isApplied = appearance.letterStyle === f.applyId && f.id !== 'great-vibes'
              return (
                <div key={f.id} className="heritage-type-card">
                  <div className="heritage-type-top">
                    <div>
                      <span className="heritage-type-num">{f.num} · {f.styleLabel}</span>
                      <h4 className="heritage-type-name" style={{ fontFamily: f.fontFamily }}>
                        {f.fontName}
                      </h4>
                    </div>
                    <button
                      type="button"
                      className={`heritage-mini-btn ${isApplied ? 'active' : ''}`}
                      onClick={() => onApplyFont(f.applyId)}
                    >
                      {isApplied ? '✓ Applied' : 'Use in App'}
                    </button>
                  </div>

                  <div
                    className={`heritage-alphabet-box ${f.id === 'great-vibes' ? 'is-script' : ''}`}
                    style={{ fontFamily: f.fontFamily }}
                  >
                    <div className="alpha-upper">{UPPER}</div>
                    <div className="alpha-lower">{LOWER}</div>
                  </div>

                  <p className="heritage-type-note">{f.note}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* SECTION 03: APPLE MACBOOK MOCKUPS IN 3 OPTIONS */}
        <section className="heritage-section" aria-label="Apple MacBook Mockups">
          <div className="heritage-sec-head">
            <span className="heritage-sec-num">03</span>
            <h3 className="heritage-sec-title">Apple MacBook Editions — Light · Dark · Vintage</h3>
            <span className="heritage-sec-hint">Complete Home Screen, Navbar, Buttons, Cards, Icons &amp; Wallpaper</span>
          </div>

          <div className="heritage-mac-grid">
            {MACBOOK_VARIANTS.map((mac) => {
              const isAppActive =
                (mac.id === 'light' && !dark && appearance.presetId === 'burgundy-gold') ||
                (mac.id === 'dark' && dark && (appearance.presetId === 'vintage-olive' || appearance.presetId === 'burgundy-gold')) ||
                (mac.id === 'vintage' && !dark && appearance.presetId === 'vintage-olive')
              const isFocused = activePreviewMac === mac.id

              return (
                <div
                  key={mac.id}
                  className={`heritage-mac-unit ${isFocused ? 'focused' : ''}`}
                  onClick={() => setActivePreviewMac(mac.id)}
                >
                  {/* Realistic Aluminum MacBook Hardware Mockup */}
                  <div className="mac-hw-lid">
                    <div className="mac-hw-notch" aria-hidden="true">
                      <span className="mac-hw-cam" />
                    </div>
                    <div
                      className="mac-hw-screen"
                      style={{
                        background: mac.screenBg,
                        color: mac.ink,
                        borderColor: mac.borderColor,
                      }}
                    >
                      <WallpaperPattern variant={mac.wallpaperType} />

                      {/* Miniature UI Inside MacBook Display */}
                      <div className="mac-ui-shell">
                        {/* Navigation Bar */}
                        <div
                          className="mac-ui-navbar"
                          style={{
                            borderBottomColor: mac.borderColor,
                            background: mac.id === 'light' ? 'rgba(245,239,224,0.86)' : mac.id === 'dark' ? 'rgba(43,43,43,0.88)' : 'rgba(74,82,64,0.88)',
                          }}
                        >
                          <span className="mac-ui-dots">
                            <i style={{ background: '#6E2C2C' }} />
                            <i style={{ background: '#B8964F' }} />
                            <i style={{ background: '#4A5240' }} />
                          </span>
                          <span className="mac-ui-brand" style={{ fontFamily: "'Playfair Display', serif" }}>
                            VSIP Heritage
                          </span>
                          <span className="mac-ui-navlinks" style={{ color: mac.mutedInk }}>
                            <u>Home</u> · Plan · Vault
                          </span>
                        </div>

                        {/* Home Screen Content */}
                        <div className="mac-ui-body">
                          <div className="mac-ui-hero-card" style={{ background: mac.cardBg, borderColor: mac.borderColor }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span className="mac-ui-script" style={{ fontFamily: "'Great Vibes', cursive", color: mac.accent }}>
                                Heritage Edition
                              </span>
                              <span className="mac-ui-icons" style={{ color: mac.accent }}>
                                <Icon name="home" size={11} />
                                <Icon name="leaf" size={11} />
                                <Icon name="shield" size={11} />
                              </span>
                            </div>
                            <strong className="mac-ui-h1" style={{ fontFamily: "'Playfair Display', serif" }}>
                              Together We Build
                            </strong>
                            <p className="mac-ui-p" style={{ color: mac.mutedInk }}>
                              Warm tactile craft with clear civic numbers.
                            </p>
                            <div className="mac-ui-actions">
                              <span
                                className="mac-ui-btn"
                                style={{ background: mac.buttonBg, color: mac.buttonInk }}
                              >
                                Explore
                              </span>
                              <span
                                className="mac-ui-btn outline"
                                style={{ borderColor: mac.accent, color: mac.ink }}
                              >
                                Charter
                              </span>
                            </div>
                          </div>

                          <div className="mac-ui-cards-row">
                            {[
                              { k: 'Corpus', v: '₹1.20 Cr' },
                              { k: 'Projects', v: '06 Active' },
                            ].map((stat) => (
                              <div
                                key={stat.k}
                                className="mac-ui-mini-card"
                                style={{ background: mac.cardBg, borderColor: mac.borderColor }}
                              >
                                <small style={{ color: mac.mutedInk }}>{stat.k}</small>
                                <strong style={{ fontFamily: "'Freeman', sans-serif", color: mac.ink }}>
                                  {stat.v}
                                </strong>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mac-hw-base" aria-hidden="true">
                    <div className="mac-hw-lip" />
                  </div>

                  {/* Caption + One-Click Apply Button */}
                  <div className="heritage-mac-caption">
                    <div>
                      <strong>{mac.title}</strong>
                      <span>{mac.subtitle}</span>
                    </div>
                    <button
                      type="button"
                      className={`heritage-apply-btn ${isAppActive ? 'active' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        onApplyVariant(mac.id)
                      }}
                    >
                      {isAppActive ? '✓ Active in App' : `Apply ${mac.id.charAt(0).toUpperCase() + mac.id.slice(1)}`}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* SECTION 04: UI ELEMENTS & WALLPAPER KIT */}
        <section className="heritage-section" aria-label="UI Elements and Wallpapers">
          <div className="heritage-sec-head">
            <span className="heritage-sec-num">04</span>
            <h3 className="heritage-sec-title">UI Elements, Icons &amp; Matching Wallpapers</h3>
            <span className="heritage-sec-hint">Unified gold hairline geometry across every control</span>
          </div>

          <div className="heritage-uikit-grid">
            {/* Buttons & Nav Specimen */}
            <div className="heritage-kit-box">
              <div className="heritage-kit-label">Navigation Bar &amp; Buttons</div>
              <div className="heritage-kit-navbar">
                <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: '#2B2B2B' }}>
                  VSIP Classic
                </span>
                <span className="heritage-kit-navlinks">
                  <strong style={{ color: '#6E2C2C' }}>Overview</strong>
                  <span>Studio</span>
                  <span>Charter</span>
                </span>
              </div>
              <div className="heritage-kit-btnrow">
                <span className="hbtn hbtn-burgundy">Primary Action</span>
                <span className="hbtn hbtn-olive">Vintage Olive</span>
                <span className="hbtn hbtn-gold">Gold Outline</span>
                <span className="hbtn hbtn-sand">Soft Sand</span>
              </div>
            </div>

            {/* Cards & Icons Specimen */}
            <div className="heritage-kit-box">
              <div className="heritage-kit-label">Classic Card &amp; Line Icons</div>
              <div className="heritage-kit-card-sample">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: '1.25rem', color: '#6E2C2C' }}>
                    Village Charter
                  </span>
                  <span className="heritage-hex" style={{ fontSize: '0.68rem' }}>ART. 01</span>
                </div>
                <strong style={{ fontFamily: "'Playfair Display', serif", fontSize: '0.96rem', color: '#2B2B2B' }}>
                  Transparent Governance &amp; Audit
                </strong>
                <div className="heritage-kit-icons">
                  {(['home', 'leaf', 'landmark', 'shield', 'book', 'sun'] as const).map((ic) => (
                    <span key={ic} className="heritage-icon-chip">
                      <Icon name={ic} size={15} />
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 3 Wallpapers Specimen */}
            <div className="heritage-kit-box">
              <div className="heritage-kit-label">Desktop &amp; MacBook Wallpapers</div>
              <div className="heritage-wall-trio">
                {(['ivory', 'charcoal', 'olive'] as const).map((w) => (
                  <div key={w} className="heritage-wall-thumb">
                    <WallpaperPattern variant={w} />
                    <span>{w === 'ivory' ? 'Light Ivory' : w === 'charcoal' ? 'Dark Gold' : 'Vintage Olive'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </article>
    </div>
  )
}
