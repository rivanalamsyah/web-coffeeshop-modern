'use client'

import { GlassCard } from '@/components/ui/glass-card'
import { GlassButton } from '@/components/ui/glass-card'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Menu', href: '#menu-highlights' },
    { name: 'Promo', href: '#special-promo' },
    { name: 'Gallery', href: '#interior-gallery' },
    { name: 'Location', href: '#location-hours' }
  ]

  const socialLinks = [
    { name: 'Instagram', icon: '📷', href: 'https://instagram.com/nyhavncoffee' },
    { name: 'TikTok', icon: '🎵', href: 'https://tiktok.com/@nyhavncoffee' },
    { name: 'Facebook', icon: '📘', href: 'https://facebook.com/nyhavncoffee' }
  ]

  const scrollToSection = (sectionId: string) => {
    const section = document.querySelector(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const orderViaWhatsApp = () => {
    const message = "Halo Nyhavn Coffee, saya ingin memesan"
    window.open(`https://wa.me/628123456789?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <footer className="bg-[#0A0F14] border-t border-white/10 grain-texture">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M2,21V19H20V21H2M20,8V5H18V8H20M20,3A2,2 0 0,1 22,5V8A2,2 0 0,1 20,10H18V13A4,4 0 0,1 14,17H8A4,4 0 0,1 4,13V3H20M16,5H6V13A2,2 0 0,0 8,15H14A2,2 0 0,0 16,13V5Z"/>
                </svg>
              </div>
              <span className="text-xl font-bold text-white">Nyhavn Coffee</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Modern Scandinavian coffee experience dengan kopi premium dan suasana cozy di Jakarta.
            </p>
            <GlassButton 
              variant="primary" 
              size="sm"
              onClick={orderViaWhatsApp}
              external
            >
              Order via WhatsApp
            </GlassButton>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/60 hover:text-amber-400 transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-sm text-white/60">
              <p>📍 Jl. Scandinavian No. 123, Jakarta</p>
              <p>📱 +62 812-3456-7890</p>
              <p>📧 hello@nyhavncoffee.com</p>
              <p>⏰ Mon-Sun: 08:00 - 22:00</p>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white font-semibold mb-4">Follow Us</h3>
            <div className="space-y-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/60 hover:text-amber-400 transition-colors text-sm"
                >
                  <span>{social.icon}</span>
                  {social.name}
                </a>
              ))}
            </div>
            
            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-white/60 text-sm mb-2">Subscribe for updates</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 text-sm focus:outline-none focus:border-amber-400 focus:bg-white/15"
                />
                <button className="px-3 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors text-sm">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              © {currentYear} Nyhavn Coffee. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-white/50 text-sm">
              <button className="hover:text-amber-400 transition-colors">
                Privacy Policy
              </button>
              <button className="hover:text-amber-400 transition-colors">
                Terms of Service
              </button>
              <button className="hover:text-amber-400 transition-colors">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}