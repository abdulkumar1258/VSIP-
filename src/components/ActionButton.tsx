import React, { useEffect, useState } from 'react'
import { Icon } from './Icons'

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'cta' | 'secondary' | 'blue' | 'ghost'
  size?: 'sm' | 'md'
  successLabel?: string
  onAction: () => void
  children: React.ReactNode
}

/**
 * Button with crisp hover lift, tactile press scale, sheen sweep,
 * and temporary animated success confirmation state.
 */
export function ActionButton({
  variant = 'primary',
  size = 'md',
  successLabel = 'Done',
  onAction,
  children,
  className = '',
  type = 'button',
  ...rest
}: ActionButtonProps) {
  const [succeeded, setSucceeded] = useState(false)

  useEffect(() => {
    if (!succeeded) return
    const timer = window.setTimeout(() => setSucceeded(false), 1800)
    return () => window.clearTimeout(timer)
  }, [succeeded])

  const handleClick = () => {
    onAction()
    setSucceeded(true)
  }

  return (
    <button
      type={type}
      className={`btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${succeeded ? 'btn-success-state' : ''} ${className}`}
      onClick={handleClick}
      {...rest}
    >
      {succeeded ? (
        <span className="btn-success-inner">
          <Icon name="check" size={size === 'sm' ? 14 : 16} />
          <span>{successLabel}</span>
        </span>
      ) : (
        children
      )}
    </button>
  )
}
