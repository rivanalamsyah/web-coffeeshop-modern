'use client'

import { HeroSection } from '@/components/sections/hero-section'
import { AboutSection } from '@/components/sections/about-section'
import { MenuHighlights } from '@/components/sections/menu-highlights'
import { SpecialPromoSection } from '@/components/sections/special-promo-section'
import { SeasonalDrinksSection } from '@/components/sections/seasonal-drinks-section'
import { InteriorGallerySection } from '@/components/sections/interior-gallery-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { LocationHoursSection } from '@/components/sections/location-hours-section'
import { Footer } from '@/components/sections/footer'
import { MembershipPopup } from '@/components/ui/marketing-components'
import { StickyWhatsAppButton } from '@/components/ui/marketing-components'
import { useState, useEffect } from 'react'

export default function Home() {
  const [showMembershipPopup, setShowMembershipPopup] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Show loading screen for 2 seconds
    const loadingTimer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    // Show membership popup after 5 seconds
    const popupTimer = setTimeout(() => {
      setShowMembershipPopup(true)
    }, 5000)

    return () => {
      clearTimeout(loadingTimer)
      clearTimeout(popupTimer)
    }
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A0F14] to-[#1a2332] flex items-center justify-center">
        <div className="text-center animate-fadeInUp">
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-2xl animate-pulse-glow">
            <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2,21V19H20V21H2M20,8V5H18V8H20M20,3A2,2 0 0,1 22,5V8A2,2 0 0,1 20,10H18V13A4,4 0 0,1 14,17H8A4,4 0 0,1 4,13V3H20M16,5H6V13A2,2 0 0,0 8,15H14A2,2 0 0,0 16,13V5Z"/>
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Nyhavn Coffee</h1>
          <p className="text-amber-400 animate-pulse">Brewing perfection...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0A0F14]">
      <HeroSection />
      <AboutSection />
      <MenuHighlights />
      <SpecialPromoSection />
      <SeasonalDrinksSection />
      <InteriorGallerySection />
      <TestimonialsSection />
      <LocationHoursSection />
      <Footer />
      
      {/* Marketing Components */}
      <StickyWhatsAppButton />
      <MembershipPopup 
        isOpen={showMembershipPopup} 
        onClose={() => setShowMembershipPopup(false)} 
      />
    </div>
  )
}