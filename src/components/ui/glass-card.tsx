'use client'

import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  blur?: 'sm' | 'md' | 'lg' | 'xl'
  opacity?: 'light' | 'medium' | 'heavy'
  border?: boolean
  glow?: boolean
}

export function GlassCard({ 
  children, 
  className, 
  blur = 'md',
  opacity = 'medium',
  border = true,
  glow = false
}: GlassCardProps) {
  const blurClasses = {
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md',
    lg: 'backdrop-blur-lg',
    xl: 'backdrop-blur-xl'
  }

  const opacityClasses = {
    light: 'bg-white/10',
    medium: 'bg-white/15',
    heavy: 'bg-white/20'
  }

  return (
    <div
      className={cn(
        'rounded-2xl shadow-xl',
        blurClasses[blur],
        opacityClasses[opacity],
        border && 'border border-white/20',
        glow && 'shadow-2xl shadow-amber-500/20',
        className
      )}
    >
      {children}
    </div>
  )
}

interface GlassButtonProps {
  children: ReactNode
  onClick?: () => void
  href?: string
  className?: string
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  external?: boolean
}

export function GlassButton({ 
  children, 
  onClick, 
  href, 
  className, 
  variant = 'primary',
  size = 'md',
  external = false
}: GlassButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center rounded-xl font-medium transition-all duration-300 backdrop-blur-md border'
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-amber-600 to-amber-700 text-white border-amber-500/30 hover:from-amber-700 hover:to-amber-800 hover:shadow-lg hover:shadow-amber-500/25 hover:scale-105',
    secondary: 'bg-white/15 text-white border-white/20 hover:bg-white/25 hover:shadow-lg hover:scale-105',
    outline: 'bg-transparent text-amber-500 border-amber-500/50 hover:bg-amber-500/10 hover:border-amber-400 hover:shadow-lg hover:shadow-amber-500/20'
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  const classes = cn(baseClasses, variantClasses[variant], sizeClasses[size], className)

  if (href) {
    return (
      <a 
        href={href} 
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}