import React, { useEffect, useRef, useState } from 'react'

interface AnimatedNumberProps {
  value: number
  format?: (n: number) => string
  duration?: number
  className?: string
}

/**
 * Smoothly tweens displayed numbers on mount and value updates using tabular numerals.
 */
export function AnimatedNumber({
  value,
  format = (n) => Math.round(n).toLocaleString('en-IN'),
  duration = 480,
  className = '',
}: AnimatedNumberProps) {
  const [display, setDisplay] = useState(value)
  const prevRef = useRef(value)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const from = prevRef.current
    const to = value
    if (prefersReduced || from === to) {
      setDisplay(to)
      prevRef.current = to
      return
    }

    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      // Ease out quart
      const eased = 1 - Math.pow(1 - p, 4)
      setDisplay(from + (to - from) * eased)
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        prevRef.current = to
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      prevRef.current = value
    }
  }, [value, duration])

  return <span className={`num-tabular ${className}`}>{format(display)}</span>
}

interface NumberCurrencyProps {
  amount: number
  compact?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl'
  light?: boolean
  zeroLabel?: string
}

/**
 * Splits currency symbol, main digits, and Indian unit suffix (L / Cr) for clear scannability,
 * with a dedicated muted dashed-pill state for zero balances.
 */
export function NumberCurrency({
  amount,
  compact = false,
  size = 'md',
  light = false,
  zeroLabel,
}: NumberCurrencyProps) {
  const isZero = Math.round(amount) === 0
  const abs = Math.abs(amount)
  let main = ''
  let unit = ''

  if (isZero) {
    main = '0'
  } else if (compact) {
    if (abs >= 10000000) {
      main = (amount / 10000000).toFixed(2)
      unit = 'Cr'
    } else if (abs >= 100000) {
      main = (amount / 100000).toFixed(2)
      unit = 'L'
    } else if (abs >= 1000) {
      main = (amount / 1000).toFixed(1)
      unit = 'k'
    } else {
      main = Math.round(amount).toLocaleString('en-IN')
    }
  } else {
    main = Math.round(amount).toLocaleString('en-IN')
  }

  return (
    <span className={`num-currency num-size-${size} ${light ? 'num-light' : ''} ${isZero ? 'num-zero' : ''}`}>
      <span className="num-symbol" aria-hidden="true">₹</span>
      <span className="num-digits">{main}</span>
      {unit && <span className="num-unit">{unit}</span>}
      {isZero && zeroLabel && <span className="num-zero-tag">{zeroLabel}</span>}
    </span>
  )
}

interface NumberStepperProps {
  id: string
  label: string
  value: number
  min: number
  max: number
  step?: number
  unit?: string
  prefix?: string
  hint?: string
  presets?: number[]
  formatPreset?: (n: number) => string
  onChange: (next: number) => void
}

/**
 * Precision fintech-grade number control combining - / + steppers, direct numeric input,
 * smooth range slider, and instant preset chips.
 */
export function NumberStepper({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  prefix,
  hint,
  presets,
  formatPreset,
  onChange,
}: NumberStepperProps) {
  const clamp = (n: number) => Math.max(min, Math.min(max, n))

  return (
    <div className="num-control-box">
      <div className="num-control-head">
        <label className="field-label" htmlFor={id} style={{ margin: 0 }}>
          {label}
        </label>
        <div className={`num-stepper ${value === 0 ? 'is-zero' : ''}`} role="group" aria-label={`${label} stepper`}>
          <button
            type="button"
            className="num-step-btn"
            aria-label={`Decrease ${label}`}
            disabled={value <= min}
            onClick={() => onChange(clamp(value - step))}
          >
            −
          </button>
          <div className="num-input-wrap">
            {prefix && <span className="num-input-affix">{prefix}</span>}
            <input
              id={id}
              type="number"
              className="num-input-field"
              min={min}
              max={max}
              step={step}
              value={value}
              onChange={(e) => {
                const raw = Number(e.target.value)
                if (!Number.isNaN(raw)) onChange(clamp(raw))
              }}
            />
            {unit && <span className="num-input-affix">{unit}</span>}
          </div>
          <button
            type="button"
            className="num-step-btn"
            aria-label={`Increase ${label}`}
            disabled={value >= max}
            onClick={() => onChange(clamp(value + step))}
          >
            +
          </button>
        </div>
      </div>

      <input
        type="range"
        className="range-input"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={`${label} slider`}
        onChange={(e) => onChange(clamp(+e.target.value))}
      />

      <div className="num-control-foot">
        {hint && <span className="field-hint">{hint}</span>}
        {presets && presets.length > 0 && (
          <div className="num-presets">
            {presets.map((p) => (
              <button
                key={p}
                type="button"
                className={`num-preset-chip ${value === p ? 'active' : ''}`}
                onClick={() => onChange(p)}
              >
                {formatPreset ? formatPreset(p) : `${prefix ?? ''}${p.toLocaleString('en-IN')}${unit ? ` ${unit}` : ''}`}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function NumIndex({ index }: { index: number }) {
  return (
    <span className="num-index" aria-hidden="true">
      {String(index).padStart(2, '0')}
    </span>
  )
}
