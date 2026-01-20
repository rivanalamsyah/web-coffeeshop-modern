'use client'

import { GlassCard } from '@/components/ui/glass-card'
import { GlassButton } from '@/components/ui/glass-card'

export function LocationHoursSection() {
  const orderViaWhatsApp = () => {
    const message = "Halo Nyhavn Coffee, saya ingin memesan untuk delivery/pickup"
    window.open(`https://wa.me/628123456789?text=${encodeURIComponent(message)}`, '_blank')
  }

  const reserveTable = () => {
    const message = "Halo Nyhavn Coffee, saya ingin reservasi meja"
    window.open(`https://wa.me/628123456789?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <section id="location" className="py-20 px-6 bg-linear-to-b from-[#0A0F14] to-[#1a2332] grain-texture">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Location & Hours
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-amber-600 mx-auto mb-6" />
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Temukan kami di lokasi strategis dan nikmati kopi terbaik setiap hari
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map Section */}
          <div className="animate-slideInLeft">
            <GlassCard blur="lg" opacity="medium" className="overflow-hidden">
              <div className="relative h-96 lg:h-full min-h-[400px]">
                {/* Google Maps Embed */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613507864!3d-6.194741395493371!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5390917b759%3A0x6b45e67356080477!2sMonas!5e0!3m2!1sen!2sid!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-2xl"
                />
                
                {/* Floating Info Card */}
                <div className="absolute bottom-6 left-6 right-6">
                  <GlassCard blur="md" opacity="heavy" className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-white font-medium">Open Now - Closes at 10PM</span>
                    </div>
                  </GlassCard>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Information Section */}
          <div className="space-y-8 animate-slideInRight">
            {/* Address */}
            <GlassCard blur="lg" opacity="medium" className="p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <svg className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                Address
              </h3>
              <div className="space-y-3 text-white/80">
                <p className="flex items-center gap-3">
                  <span className="text-amber-400">📍</span>
                  Jl. Scandinavian No. 123, Jakarta Selatan
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-amber-400">🏢</span>
                  Nyhavn Building, Ground Floor
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-amber-400">📮</span>
                  Kode Pos: 12345
                </p>
              </div>
            </GlassCard>

            {/* Operating Hours */}
            <GlassCard blur="lg" opacity="medium" className="p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <svg className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                Operating Hours
              </h3>
              <div className="space-y-3">
                {[
                  { day: "Monday - Friday", hours: "08:00 - 22:00", highlight: false },
                  { day: "Saturday", hours: "08:00 - 23:00", highlight: false },
                  { day: "Sunday", hours: "08:00 - 22:00", highlight: false }
                ].map((schedule, index) => (
                  <div 
                    key={index}
                    className={`flex justify-between items-center p-3 rounded-lg ${
                      schedule.highlight 
                        ? 'bg-amber-500/20 border border-amber-500/30' 
                        : 'bg-white/5'
                    }`}
                  >
                    <span className="text-white font-medium">{schedule.day}</span>
                    <span className={`font-semibold ${schedule.highlight ? 'text-amber-400' : 'text-white'}`}>
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Contact Information */}
            <GlassCard blur="lg" opacity="medium" className="p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <svg className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Contact
              </h3>
              <div className="space-y-3 text-white/80">
                <p className="flex items-center gap-3">
                  <span className="text-amber-400">📱</span>
                  +62 812-3456-7890
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-amber-400">📧</span>
                  hello@nyhavncoffee.com
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-amber-400">💬</span>
                  WhatsApp: +62 812-3456-7890
                </p>
              </div>
            </GlassCard>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <GlassButton 
                variant="primary" 
                onClick={orderViaWhatsApp}
                external
              >
                Order Delivery
              </GlassButton>
              <GlassButton 
                variant="outline" 
                onClick={reserveTable}
              >
                Reserve Table
              </GlassButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}