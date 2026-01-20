'use client'

import { GlassCard } from '@/components/ui/glass-card'
import { GlassButton } from '@/components/ui/glass-card'
import { FloatingElement } from '@/components/ui/animated-elements'
import { useState, useEffect } from 'react'

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu-highlights')
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const orderViaWhatsApp = () => {
    const message = "Halo Nyhavn Coffee, saya ingin memesan..."
    window.open(`https://wa.me/628123456789?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden grain-texture">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0F14] via-[#1a2332] to-[#0A0F14]" />
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url('/coffee-interior-1.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Floating Coffee Beans */}
      <FloatingElement delay={0} duration={4} className="absolute top-20 left-10 z-10">
        <div className="w-8 h-8 bg-amber-700 rounded-full opacity-60" />
      </FloatingElement>
      <FloatingElement delay={1} duration={3.5} className="absolute top-40 right-20 z-10">
        <div className="w-6 h-6 bg-amber-800 rounded-full opacity-50" />
      </FloatingElement>
      <FloatingElement delay={2} duration={4.5} className="absolute bottom-40 left-20 z-10">
        <div className="w-7 h-7 bg-amber-600 rounded-full opacity-55" />
      </FloatingElement>
      <FloatingElement delay={0.5} duration={3} className="absolute bottom-20 right-10 z-10">
        <div className="w-5 h-5 bg-amber-700 rounded-full opacity-45" />
      </FloatingElement>

      {/* Hero Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
        <GlassCard 
          blur="xl" 
          opacity="medium" 
          className="p-12 animate-fadeInUp"
          glow={true}
        >
          {/* Logo */}
          <div className="mb-8 animate-slideInLeft">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-2xl animate-pulse-glow">
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2,21V19H20V21H2M20,8V5H18V8H20M20,3A2,2 0 0,1 22,5V8A2,2 0 0,1 20,10H18V13A4,4 0 0,1 14,17H8A4,4 0 0,1 4,13V3H20M16,5H6V13A2,2 0 0,0 8,15H14A2,2 0 0,0 16,13V5Z"/>
              </svg>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-2">
              Nyhavn Coffee
            </h1>
          </div>

          {/* Main Heading */}
          <div className="mb-6 animate-slideInRight" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4 leading-tight">
              A Modern Scandinavian<br />Coffee Experience
            </h2>
          </div>

          {/* Subheading */}
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            Handcrafted coffee, fresh atmosphere, and premium beans.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
            <GlassButton 
              onClick={orderViaWhatsApp}
              variant="primary" 
              size="lg"
              external
              className="animate-pulse-glow"
            >
              Order Now
            </GlassButton>
            <GlassButton 
              onClick={scrollToMenu}
              variant="outline" 
              size="lg"
            >
              See Menu
            </GlassButton>
          </div>

          {/* Operating Hours */}
          <div className="animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
            <p className="text-amber-400 text-sm font-medium animate-pulse">
              Open Everyday — 8AM to 10PM
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}