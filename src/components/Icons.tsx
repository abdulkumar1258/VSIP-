import React from 'react'

export function VsipLogo({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect width="64" height="64" rx="16" fill="#14452F" />
      <path
        d="M16 32L32 18L48 32"
        stroke="#FFFFFF"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 31V46H42V31"
        stroke="#FFFFFF"
        strokeWidth="3.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M29 46V37H35V46" fill="#8CD4B0" />
      <circle cx="32" cy="13" r="3.2" fill="#6BB6E6" />
    </svg>
  )
}

export function VsipSmileBadge({ size = 38 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="mac-smile-badge"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="macSmileBg" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2D8A64" />
          <stop offset="55%" stopColor="#14452F" />
          <stop offset="100%" stopColor="#1D5A7A" />
        </linearGradient>
        <linearGradient id="macSmileSheen" x1="12" y1="6" x2="48" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#macSmileBg)" />
      <rect x="2.5" y="2.5" width="59" height="59" rx="15.5" stroke="#FFFFFF" strokeOpacity="0.28" />
      <path d="M6 18C6 10.2 12.2 4 20 4H44C51.8 4 58 10.2 58 18V25C44 31 20 31 6 25V18Z" fill="url(#macSmileSheen)" />
      {/* Friendly Finder-inspired civic smile face */}
      <circle cx="22.5" cy="25.5" r="3" fill="#FFFFFF" />
      <circle cx="41.5" cy="25.5" r="3" fill="#FFFFFF" />
      <path
        d="M32 23V33.5C32 35 30.8 36 29.5 36"
        stroke="#9BE8BF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M19.5 39.5C23 45 27.5 47.5 32 47.5C36.5 47.5 41 45 44.5 39.5"
        stroke="#FFFFFF"
        strokeWidth="3.6"
        strokeLinecap="round"
        className="mac-smile-curve"
      />
      <circle cx="49" cy="14" r="3.5" fill="#F29B38" />
    </svg>
  )
}

interface IconProps {
  name:
    | 'home'
    | 'cube'
    | 'wallet'
    | 'folder'
    | 'landmark'
    | 'layers'
    | 'shield'
    | 'chart'
    | 'spark'
    | 'menu'
    | 'close'
    | 'sun'
    | 'moon'
    | 'info'
    | 'warn'
    | 'check'
    | 'arrowRight'
    | 'external'
    | 'plus'
    | 'trash'
    | 'move'
    | 'ruler'
    | 'download'
    | 'rotate'
    | 'zoomIn'
    | 'zoomOut'
    | 'print'
    | 'send'
    | 'lock'
    | 'users'
    | 'water'
    | 'leaf'
    | 'heart'
    | 'book'
    | 'sprout'
    | 'smile'
    | 'palette'
  size?: number
  className?: string
}

const ICONS: Record<IconProps['name'], React.ReactNode> = {
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
      <path d="M9.5 20v-6h5v6" />
    </>
  ),
  cube: (
    <>
      <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
      <path d="m3 7 9 5 9-5M12 12v10" />
    </>
  ),
  wallet: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3 10h18M16 14h2" />
    </>
  ),
  folder: <path d="M3 6.5A2 2 0 0 1 5 4.5h4.5l2 2H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6.5Z" />,
  landmark: (
    <>
      <path d="M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18M12 3 3 8h18L12 3Z" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12.5 9 5 9-5M3 16.5l9 5 9-5" />
    </>
  ),
  shield: <path d="M12 3 4 6.5v5.5c0 4.8 3.4 8.2 8 9.5 4.6-1.3 8-4.7 8-9.5V6.5L12 3Z" />,
  chart: (
    <>
      <path d="M4 19h16M7 16v-5M12 16V7M17 16v-8" />
    </>
  ),
  spark: (
    <>
      <path d="m12 3 1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3Z" />
      <path d="M19 16.5v4M17 18.5h4" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
    </>
  ),
  moon: <path d="M20 14.2A8 8 0 1 1 9.8 4a6.4 6.4 0 0 0 10.2 10.2Z" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  warn: (
    <>
      <path d="M12 3.5 2.5 20h19L12 3.5Z" />
      <path d="M12 10v4.5M12 17.2h.01" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  arrowRight: <path d="M5 12h14m-5-5 5 5-5 5" />,
  external: (
    <>
      <path d="M14 4h6v6M20 4 10 14" />
      <path d="M19 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  trash: (
    <>
      <path d="M4 7h16M9.5 4h5M6 7l1 13h10l1-13" />
    </>
  ),
  move: (
    <>
      <path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" />
    </>
  ),
  ruler: (
    <>
      <path d="M4 16 16 4l4 4L8 20l-4-4Z" />
      <path d="m9 11 2 2M12 8l2 2M6.5 13.5l2 2" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v11m-4.5-4L12 15.5 16.5 11" />
      <path d="M4 19h16" />
    </>
  ),
  rotate: (
    <>
      <path d="M20 11a8 8 0 1 0-2.3 5.7" />
      <path d="M20 5v6h-6" />
    </>
  ),
  zoomIn: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4.2-4.2M11 8v6M8 11h6" />
    </>
  ),
  zoomOut: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4.2-4.2M8 11h6" />
    </>
  ),
  print: (
    <>
      <path d="M7 8V4h10v4M5 17H3v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6h-2" />
      <rect x="7" y="13" width="10" height="7" />
    </>
  ),
  send: <path d="m3 12 18-8-7 16-3-6-8-2Z" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 1 1 8 0v3" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5" />
      <circle cx="17" cy="9.5" r="2.4" />
      <path d="M16.5 14c2.1.3 3.8 1.8 4.4 4.5" />
    </>
  ),
  water: <path d="M12 3s6 7 6 11a6 6 0 1 1-12 0c0-4 6-11 6-11Z" />,
  leaf: <path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14Zm0 0 7-7" />,
  heart: <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" />,
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 20V9" />
      <path d="M12 12c-4 0-6-2.5-6-6 3.5 0 6 2 6 6Z" />
      <path d="M12 10c4 0 6-2.5 6-6-3.5 0-6 2-6 6Z" />
    </>
  ),
  smile: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 14.5c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3" />
      <path d="M9 9.8h.01M15 9.8h.01" strokeWidth="2.2" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 0 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3A3.7 3.7 0 0 0 21 10.7C21 6.4 17 3 12 3Z" />
      <circle cx="7.5" cy="10.5" r="1" fill="currentColor" />
      <circle cx="10.5" cy="7.5" r="1" fill="currentColor" />
      <circle cx="15" cy="7.5" r="1" fill="currentColor" />
      <circle cx="17" cy="11" r="1" fill="currentColor" />
    </>
  ),
}

export function Icon({ name, size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={{ flexShrink: 0 }}
    >
      {ICONS[name]}
    </svg>
  )
}
