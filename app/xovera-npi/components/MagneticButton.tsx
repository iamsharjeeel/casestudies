'use client'

import { useRef, useCallback, ReactNode, CSSProperties } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}

export default function MagneticButton({ children, className = '', style, onClick, type = 'button' }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return
    const isTouchDevice = window.matchMedia('(hover: none)').matches
    if (isTouchDevice) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const dx = e.clientX - centerX
    const dy = e.clientY - centerY
    const dist = Math.sqrt(dx * dx + dy * dy)

    if (dist < 80) {
      const tx = dx * 0.3
      const ty = dy * 0.3
      ref.current.style.transform = `translate(${tx}px, ${ty}px)`
      ref.current.style.transition = 'transform 0.1s ease'
    }
  }, [])

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return
    ref.current.style.transform = 'translate(0px, 0px)'
    ref.current.style.transition = 'transform 0.4s cubic-bezier(0.23,1,0.32,1)'
  }, [])

  return (
    <button
      ref={ref}
      type={type}
      className={className}
      style={style}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  )
}
