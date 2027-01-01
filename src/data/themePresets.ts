export type ColourPresetId =
  | 'forest'
  | 'vintage-olive'
  | 'burgundy-gold'
  | 'aqua'
  | 'indigo'
  | 'rosewood'
  | 'teal'
  | 'graphite'
  | 'custom'

export type LetterStyleId =
  | 'modern'
  | 'classic'
  | 'poppins'
  | 'freeman'
  | 'mono'
  | 'rounded'
export type LetterSpacingId = 'tight' | 'balanced' | 'airy'
export type DesignStyleId = 'os-glass' | 'classic' | 'vibrant'
export type MotionStyleId = 'spring' | 'crisp' | 'calm'
export type CornerStyleId = 'pill' | 'classic' | 'sharp'

export interface ColourPreset {
  id: Exclude<ColourPresetId, 'custom'>
  name: string
  tagline: string
  lightBg: string
  lightPrimary: string
  lightAccent: string
  darkBg: string
  darkPrimary: string
  darkAccent: string
}

export interface AppearanceConfig {
  presetId: ColourPresetId
  customPrimary: string
  customAccent: string
  customBg: string
  letterStyle: LetterStyleId
  letterSpacing: LetterSpacingId
  designStyle: DesignStyleId
  motionStyle: MotionStyleId
  cornerStyle: CornerStyleId
  showChromeDots: boolean
  showDock: boolean
  showSmile: boolean
  highContrast: boolean
}

export const DEFAULT_APPEARANCE: AppearanceConfig = {
  presetId: 'forest',
  customPrimary: '#14452f',
  customAccent: '#d96b14',
  customBg: '#eef2ef',
  letterStyle: 'modern',
  letterSpacing: 'balanced',
  designStyle: 'os-glass',
  motionStyle: 'spring',
  cornerStyle: 'pill',
  showChromeDots: true,
  showDock: true,
  showSmile: true,
  highContrast: false,
}

export const COLOUR_PRESETS: ColourPreset[] = [
  {
    id: 'forest',
    name: 'VSIP Forest Classic',
    tagline: 'Mist · Deep Forest · Solar Amber',
    lightBg: '#eef2ef',
    lightPrimary: '#14452f',
    lightAccent: '#d96b14',
    darkBg: '#0a120e',
    darkPrimary: '#3b9c6e',
    darkAccent: '#eb8226',
  },
  {
    id: 'vintage-olive',
    name: 'Heritage Ivory & Olive',
    tagline: 'Ivory #F5EFE0 · Olive #4A5240 · Gold #B8964F',
    lightBg: '#F5EFE0',
    lightPrimary: '#4A5240',
    lightAccent: '#B8964F',
    darkBg: '#2B2B2B',
    darkPrimary: '#B8964F',
    darkAccent: '#D8C3A5',
  },
  {
    id: 'burgundy-gold',
    name: 'Classic Burgundy & Sand',
    tagline: 'Ivory #F5EFE0 · Burgundy #6E2C2C · Gold #B8964F',
    lightBg: '#F5EFE0',
    lightPrimary: '#6E2C2C',
    lightAccent: '#B8964F',
    darkBg: '#2B2B2B',
    darkPrimary: '#B8964F',
    darkAccent: '#6E2C2C',
  },
  {
    id: 'aqua',
    name: 'macOS Aqua Blue',
    tagline: 'Ice Mist · Cobalt · Coral CTA',
    lightBg: '#edf3f8',
    lightPrimary: '#0d4f8b',
    lightAccent: '#df5a2b',
    darkBg: '#0b121a',
    darkPrimary: '#4ca0ea',
    darkAccent: '#f07c4e',
  },
  {
    id: 'indigo',
    name: 'Royal Indigo & Gold',
    tagline: 'Pearl · Deep Indigo · Champagne',
    lightBg: '#f2f1f7',
    lightPrimary: '#302b70',
    lightAccent: '#c77a14',
    darkBg: '#0f0e1a',
    darkPrimary: '#8680eb',
    darkAccent: '#eb9d34',
  },
  {
    id: 'rosewood',
    name: 'Rosewood Editorial',
    tagline: 'Warm Ivory · Plum · Terracotta',
    lightBg: '#f7f1ef',
    lightPrimary: '#6d1f3e',
    lightAccent: '#d25824',
    darkBg: '#170d12',
    darkPrimary: '#df6b97',
    darkAccent: '#ec7c4c',
  },
  {
    id: 'teal',
    name: 'Coastal Teal Horizon',
    tagline: 'Sea Mist · Ocean Teal · Mandarin',
    lightBg: '#ecf5f4',
    lightPrimary: '#0d565c',
    lightAccent: '#db6516',
    darkBg: '#091516',
    darkPrimary: '#3db8be',
    darkAccent: '#ee8236',
  },
  {
    id: 'graphite',
    name: 'Graphite Pro Studio',
    tagline: 'Silver · Carbon Slate · Signal Blue',
    lightBg: '#f1f2f4',
    lightPrimary: '#22272e',
    lightAccent: '#1b6ef3',
    darkBg: '#0e1013',
    darkPrimary: '#98a4b3',
    darkAccent: '#4b92ff',
  },
]

export const LETTER_STYLES: {
  id: LetterStyleId
  name: string
  sample: string
  desc: string
  fontStack: string
}[] = [
  {
    id: 'modern',
    name: 'Modern OS Sans',
    sample: 'Aa Bb 0123',
    desc: 'Crisp geometric Inter UI',
    fontStack: "'Inter Variable', 'Noto Sans Devanagari', 'Noto Sans Oriya', system-ui, -apple-system, sans-serif",
  },
  {
    id: 'classic',
    name: 'Playfair Editorial Serif',
    sample: 'Aa Bb 0123',
    desc: 'Playfair Display timeless serif',
    fontStack: "'Playfair Display', 'Iowan Old Style', Georgia, 'Noto Sans Devanagari', serif",
  },
  {
    id: 'poppins',
    name: 'Poppins Clean Modern',
    sample: 'Aa Bb 0123',
    desc: 'Clean modern geometric Poppins',
    fontStack: "'Poppins', 'Inter Variable', 'Noto Sans Devanagari', system-ui, sans-serif",
  },
  {
    id: 'freeman',
    name: 'Freeman Bold Poster',
    sample: 'Aa Bb 0123',
    desc: 'Bold display headline voice',
    fontStack: "'Freeman', 'Inter Variable', system-ui, sans-serif",
  },
  {
    id: 'mono',
    name: 'Precision Tech Mono',
    sample: 'Aa Bb 0123',
    desc: 'Geist Mono tabular engineering',
    fontStack: "'Geist Mono Variable', ui-monospace, SFMono-Regular, monospace",
  },
  {
    id: 'rounded',
    name: 'Friendly Rounded',
    sample: 'Aa Bb 0123',
    desc: 'Warm welcoming macOS civic feel',
    fontStack: "ui-rounded, 'SF Pro Rounded', 'Inter Variable', 'Noto Sans Devanagari', system-ui, sans-serif",
  },
]

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim()
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean
  const num = parseInt(full, 16)
  if (Number.isNaN(num)) return [20, 69, 47]
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)))
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
  )
}

function mixHex(hexA: string, hexB: string, weightB: number): string {
  const [r1, g1, b1] = hexToRgb(hexA)
  const [r2, g2, b2] = hexToRgb(hexB)
  const w = Math.max(0, Math.min(1, weightB))
  return rgbToHex(r1 * (1 - w) + r2 * w, g1 * (1 - w) + g2 * w, b1 * (1 - w) + b2 * w)
}

function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function loadAppearance(): AppearanceConfig {
  try {
    const raw = localStorage.getItem('vsip.appearance.v1')
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppearanceConfig>
      return { ...DEFAULT_APPEARANCE, ...parsed }
    }
  } catch {}
  return DEFAULT_APPEARANCE
}

export function saveAppearance(cfg: AppearanceConfig) {
  try {
    localStorage.setItem('vsip.appearance.v1', JSON.stringify(cfg))
  } catch {}
}

export function applyAppearanceToDom(cfg: AppearanceConfig, dark: boolean) {
  const root = document.documentElement
  const preset = COLOUR_PRESETS.find((p) => p.id === cfg.presetId)

  const rawPrimary =
    cfg.presetId === 'custom'
      ? dark
        ? mixHex(cfg.customPrimary, '#ffffff', 0.38)
        : cfg.customPrimary
      : dark
      ? preset?.darkPrimary ?? '#3b9c6e'
      : preset?.lightPrimary ?? '#14452f'

  const rawAccent =
    cfg.presetId === 'custom'
      ? dark
        ? mixHex(cfg.customAccent, '#ffffff', 0.16)
        : cfg.customAccent
      : dark
      ? preset?.darkAccent ?? '#eb8226'
      : preset?.lightAccent ?? '#d96b14'

  const rawBg =
    cfg.presetId === 'custom'
      ? dark
        ? mixHex(cfg.customBg, '#09100c', 0.88)
        : cfg.customBg
      : dark
      ? preset?.darkBg ?? '#0a120e'
      : preset?.lightBg ?? '#eef2ef'

  const primaryHover = dark ? mixHex(rawPrimary, '#ffffff', 0.16) : mixHex(rawPrimary, '#000000', 0.2)
  const primarySoft = dark ? mixHex(rawPrimary, '#0b1410', 0.78) : mixHex(rawPrimary, '#ffffff', 0.86)
  const primaryInk = luminance(rawPrimary) > 0.42 ? '#0c1510' : '#ffffff'

  const accentHover = dark ? mixHex(rawAccent, '#ffffff', 0.15) : mixHex(rawAccent, '#000000', 0.16)
  const accentInk = luminance(rawAccent) > 0.48 ? '#111612' : '#ffffff'

  const [pr, pg, pb] = hexToRgb(rawPrimary)
  const [ar, ag, ab] = hexToRgb(rawAccent)

  root.style.setProperty('--primary', rawPrimary)
  root.style.setProperty('--primary-hover', primaryHover)
  root.style.setProperty('--primary-soft', primarySoft)
  root.style.setProperty('--primary-ink', primaryInk)
  root.style.setProperty('--c-30', rawPrimary)
  root.style.setProperty('--c-60', rawBg)
  root.style.setProperty('--c-10', rawAccent)
  root.style.setProperty('--c-10-hover', accentHover)
  root.style.setProperty('--c-10-ink', accentInk)
  root.style.setProperty('--bg', rawBg)

  root.style.setProperty(
    '--mac-bg-canvas',
    `radial-gradient(960px 540px at 8% -4%, rgba(${pr}, ${pg}, ${pb}, ${dark ? 0.22 : 0.11}), transparent 62%), radial-gradient(880px 500px at 92% 4%, rgba(${ar}, ${ag}, ${ab}, ${dark ? 0.14 : 0.08}), transparent 60%), ${rawBg}`,
  )
  root.style.setProperty(
    '--mac-border',
    dark ? `rgba(${pr}, ${pg}, ${pb}, 0.24)` : `rgba(${pr}, ${pg}, ${pb}, 0.13)`,
  )
  root.style.setProperty(
    '--mac-border-hover',
    dark ? `rgba(${pr}, ${pg}, ${pb}, 0.45)` : `rgba(${pr}, ${pg}, ${pb}, 0.3)`,
  )

  const letterObj = LETTER_STYLES.find((l) => l.id === cfg.letterStyle) || LETTER_STYLES[0]
  root.style.setProperty('--font-sans', letterObj.fontStack)

  const trackingMap: Record<LetterSpacingId, string> = {
    tight: '-0.015em',
    balanced: '0em',
    airy: '0.025em',
  }
  root.style.setProperty('--letter-tracking', trackingMap[cfg.letterSpacing])

  const cornerMap: Record<CornerStyleId, { sm: string; md: string; lg: string; xl: string }> = {
    pill: { sm: '8px', md: '16px', lg: '24px', xl: '32px' },
    classic: { sm: '6px', md: '10px', lg: '14px', xl: '18px' },
    sharp: { sm: '3px', md: '5px', lg: '8px', xl: '10px' },
  }
  const c = cornerMap[cfg.cornerStyle]
  root.style.setProperty('--radius-sm', c.sm)
  root.style.setProperty('--radius-md', c.md)
  root.style.setProperty('--radius-lg', c.lg)
  root.style.setProperty('--radius-xl', c.xl)

  root.setAttribute('data-letter-style', cfg.letterStyle)
  root.setAttribute('data-design-style', cfg.designStyle)
  root.setAttribute('data-motion-style', cfg.motionStyle)
  root.setAttribute('data-corner-style', cfg.cornerStyle)
  root.setAttribute('data-chrome', cfg.showChromeDots ? 'on' : 'off')
  root.setAttribute('data-dock', cfg.showDock ? 'on' : 'off')
  root.setAttribute('data-smile', cfg.showSmile ? 'on' : 'off')
  root.setAttribute('data-contrast', cfg.highContrast ? 'high' : 'normal')
}
