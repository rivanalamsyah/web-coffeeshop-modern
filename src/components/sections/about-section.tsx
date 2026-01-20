'use client'

import { GlassCard } from '@/components/ui/glass-card'
import { GlassButton } from '@/components/ui/glass-card'

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 bg-gradient-to-b from-[#0A0F14] to-[#1a2332] grain-texture">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slideInLeft">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Crafted with Passion
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-amber-600 mb-6" />
            </div>

            <p className="text-lg text-white/80 leading-relaxed">
              Nyhavn Coffee terinspirasi dari kehangatan pelabuhan Nyhavn di Denmark — modern, cozy, dan penuh cerita.
            </p>

            <p className="text-white/70 leading-relaxed">
              Setiap cangkir kopi yang kami sajikan adalah perjalanan rasa yang memadukan tradisi Skandinavia dengan teknik modern. Dari biji kopi pilihan yang kami roasting dengan hati, hingga sajian akhir yang memanjakan indera Anda.
            </p>

            {/* Value Icons */}
            <div className="grid sm:grid-cols-3 gap-6 pt-6">
              <GlassCard blur="md" opacity="light" className="p-6 text-center hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2,21V19H20V21H2M20,8V5H18V8H20M20,3A2,2 0 0,1 22,5V8A2,2 0 0,1 20,10H18V13A4,4 0 0,1 14,17H8A4,4 0 0,1 4,13V3H20M16,5H6V13A2,2 0 0,0 8,15H14A2,2 0 0,0 16,13V5Z"/>
                  </svg>
                </div>
                <h3 className="text-white font-semibold mb-2">Premium Beans</h3>
                <p className="text-white/60 text-sm">Biji kopi pilihan dari perkebunan terbaik</p>
              </GlassCard>

              <GlassCard blur="md" opacity="light" className="p-6 text-center hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z"/>
                  </svg>
                </div>
                <h3 className="text-white font-semibold mb-2">Artisan Brewed</h3>
                <p className="text-white/60 text-sm">Dibuat dengan teknik dan peralatan terbaik</p>
              </GlassCard>

              <GlassCard blur="md" opacity="light" className="p-6 text-center hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/>
                  </svg>
                </div>
                <h3 className="text-white font-semibold mb-2">Fresh & Local</h3>
                <p className="text-white/60 text-sm">Bahan segar dari supplier lokal terpercaya</p>
              </GlassCard>
            </div>

            <GlassButton 
              variant="outline" 
              className="w-full sm:w-auto"
              onClick={() => {
                const menuSection = document.getElementById('menu-highlights')
                if (menuSection) {
                  menuSection.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              Explore Our Menu
            </GlassButton>
          </div>

          {/* Right Image */}
          <div className="relative animate-slideInRight">
            <GlassCard blur="lg" opacity="medium" className="overflow-hidden">
              <div 
                className="h-96 lg:h-full min-h-[400px] rounded-2xl"
                style={{
                  backgroundImage: `url('/coffee-interior-1.jpg')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
              />
            </GlassCard>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 animate-float">
              <GlassCard blur="md" opacity="heavy" className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-white font-medium">Open Now</span>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}