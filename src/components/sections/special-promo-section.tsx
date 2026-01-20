'use client'

import { GlassCard } from '@/components/ui/glass-card'
import { GlassButton } from '@/components/ui/glass-card'
import { CountdownTimer } from '@/components/ui/animated-elements'
import { useState, useEffect } from 'react'

interface Promo {
  id: number
  title: string
  description: string
  discount: string
  validUntil: Date
  type: 'percentage' | 'bogo' | 'special'
  icon: string
  color: string
}

export function SpecialPromoSection() {
  const [currentDate, setCurrentDate] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const promos: Promo[] = [
    {
      id: 1,
      title: "Weekday Promo",
      description: "All Coffee Beverages",
      discount: "20% OFF",
      validUntil: new Date(currentDate.getTime() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      type: 'percentage',
      icon: '☕',
      color: 'amber'
    },
    {
      id: 2,
      title: "Buy 2 Get 1",
      description: "Selected Pastries",
      discount: "FREE 1",
      validUntil: new Date(currentDate.getTime() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
      type: 'bogo',
      icon: '🥐',
      color: 'rose'
    },
    {
      id: 3,
      title: "Student Discount",
      description: "Show your student ID",
      discount: "15% OFF",
      validUntil: new Date(currentDate.getTime() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      type: 'percentage',
      icon: '🎓',
      color: 'blue'
    },
    {
      id: 4,
      title: "Member Rewards",
      description: "Join Nyhavn Club",
      discount: "Points + Vouchers",
      validUntil: new Date(currentDate.getTime() + 90 * 24 * 60 * 60 * 1000), // 90 days from now
      type: 'special',
      icon: '⭐',
      color: 'purple'
    }
  ]

  const orderViaWhatsApp = (promoTitle: string) => {
    const message = `Halo Nyhavn Coffee, saya ingin memesan dengan promo ${promoTitle}`
    window.open(`https://wa.me/628123456789?text=${encodeURIComponent(message)}`, '_blank')
  }

  const getColorClasses = (color: string) => {
    const colorMap = {
      amber: {
        bg: 'from-amber-500/20 to-amber-600/20',
        border: 'border-amber-500/30',
        text: 'text-amber-400',
        glow: 'shadow-amber-500/20'
      },
      rose: {
        bg: 'from-rose-500/20 to-rose-600/20',
        border: 'border-rose-500/30',
        text: 'text-rose-400',
        glow: 'shadow-rose-500/20'
      },
      blue: {
        bg: 'from-blue-500/20 to-blue-600/20',
        border: 'border-blue-500/30',
        text: 'text-blue-400',
        glow: 'shadow-blue-500/20'
      },
      purple: {
        bg: 'from-purple-500/20 to-purple-600/20',
        border: 'border-purple-500/30',
        text: 'text-purple-400',
        glow: 'shadow-purple-500/20'
      }
    }
    return colorMap[color as keyof typeof colorMap] || colorMap.amber
  }

  const mainPromo = promos[0] // Use first promo as main featured promo

  return (
    <section id="promos" className="py-20 px-6 bg-linear-to-b from-[#0A0F14] to-[#1a2332] grain-texture">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Special Promo
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-amber-600 mx-auto mb-6" />
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Penawaran terbatas — Jangan lewatkan kesempatan emas ini!
          </p>
        </div>

        {/* Main Featured Promo */}
        <div className="mb-16 animate-fadeInUp">
          <GlassCard 
            blur="xl" 
            opacity="medium" 
            className={`overflow-hidden relative bg-gradient-to-br ${getColorClasses(mainPromo.color).bg} border ${getColorClasses(mainPromo.color).border}`}
            glow={true}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
            
            <div className="relative z-10 p-8 lg:p-12">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                {/* Left Content */}
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-4xl">{mainPromo.icon}</span>
                    <div>
                      <h3 className="text-3xl font-bold text-white mb-2">{mainPromo.title}</h3>
                      <p className={`text-lg ${getColorClasses(mainPromo.color).text} font-semibold`}>
                        {mainPromo.discount}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-white/80 text-lg mb-6">
                    {mainPromo.description}
                  </p>

                  <div className="mb-8">
                    <p className="text-white/60 mb-2">Promo ends in:</p>
                    <CountdownTimer 
                      targetDate={mainPromo.validUntil} 
                      className="justify-start"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <GlassButton 
                      variant="primary" 
                      onClick={() => orderViaWhatsApp(mainPromo.title)}
                      external
                    >
                      Claim Promo Now
                    </GlassButton>
                    <GlassButton 
                      variant="outline"
                      onClick={() => {
                        const menuSection = document.getElementById('menu-highlights')
                        if (menuSection) {
                          menuSection.scrollIntoView({ behavior: 'smooth' })
                        }
                      }}
                    >
                      View Menu
                    </GlassButton>
                  </div>
                </div>

                {/* Right Content - Visual */}
                <div className="relative">
                  <div className="text-center">
                    <div className={`text-8xl font-bold ${getColorClasses(mainPromo.color).text} mb-4 animate-pulse`}>
                      {mainPromo.discount}
                    </div>
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center animate-pulse-glow">
                      <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M11,16.5L6.5,12L7.91,10.59L11,13.67L16.59,8.09L18,9.5L11,16.5Z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Other Promos Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promos.slice(1).map((promo, index) => {
            const colors = getColorClasses(promo.color)
            return (
              <div
                key={promo.id}
                className="animate-fadeInUp"
                style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              >
                <GlassCard 
                  blur="lg" 
                  opacity="medium" 
                  className={`p-6 bg-gradient-to-br ${colors.bg} border ${colors.border} hover:scale-105 transition-all duration-300 cursor-pointer`}
                  onClick={() => orderViaWhatsApp(promo.title)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">{promo.icon}</span>
                    <span className={`text-lg font-bold ${colors.text}`}>
                      {promo.discount}
                    </span>
                  </div>

                  <h4 className="text-xl font-semibold text-white mb-2">
                    {promo.title}
                  </h4>
                  
                  <p className="text-white/70 mb-4">
                    {promo.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-white/50 text-sm">
                      Valid until {promo.validUntil.toLocaleDateString()}
                    </span>
                    <svg className={`w-5 h-5 ${colors.text}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </GlassCard>
              </div>
            )
          })}
        </div>

        {/* Terms and Conditions */}
        <div className="text-center mt-12 animate-fadeInUp">
          <p className="text-white/50 text-sm">
            *Syarat dan ketentuan berlaku. Promo tidak dapat digabungkan dengan penawaran lainnya.
          </p>
        </div>
      </div>
    </section>
  )
}