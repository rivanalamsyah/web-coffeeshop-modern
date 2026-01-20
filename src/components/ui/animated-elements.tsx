'use client'

import { useState, useEffect } from 'react'

interface CountdownTimerProps {
  targetDate: Date
  className?: string
}

export function CountdownTimer({ targetDate, className }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = targetDate.getTime() - now

      if (distance < 0) {
        clearInterval(timer)
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  return (
    <div className={`flex gap-4 ${className}`}>
      <div className="text-center">
        <div className="text-2xl font-bold text-amber-500">{String(timeLeft.days).padStart(2, '0')}</div>
        <div className="text-xs text-white/70">Days</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-amber-500">{String(timeLeft.hours).padStart(2, '0')}</div>
        <div className="text-xs text-white/70">Hours</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-amber-500">{String(timeLeft.minutes).padStart(2, '0')}</div>
        <div className="text-xs text-white/70">Minutes</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-amber-500">{String(timeLeft.seconds).padStart(2, '0')}</div>
        <div className="text-xs text-white/70">Seconds</div>
      </div>
    </div>
  )
}

interface FloatingElementProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  className?: string
}

export function FloatingElement({ children, delay = 0, duration = 3, className }: FloatingElementProps) {
  return (
    <div 
      className={className}
      style={{
        animation: `float ${duration}s ease-in-out ${delay}s infinite`
      }}
    >
      {children}
    </div>
  )
}

interface ParallaxElementProps {
  children: React.ReactNode
  speed?: number
  className?: string
}

export function ParallaxElement({ children, speed = 0.5, className }: ParallaxElementProps) {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY * speed)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed])

  return (
    <div 
      className={className}
      style={{ transform: `translateY(${offset}px)` }}
    >
      {children}
    </div>
  )
}