'use client'

import { GlassCard } from '@/components/ui/glass-card'
import { GlassButton } from '@/components/ui/glass-card'
import { useState } from 'react'

interface MenuItem {
  id: number
  name: string
  price: string
  rating: number
  image: string
  category: 'coffee' | 'food'
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Iced Caramel Latte',
    price: 'Rp 28.000',
    rating: 5,
    image: '/iced-caramel-latte.jpg',
    category: 'coffee'
  },
  {
    id: 2,
    name: 'Cappuccino',
    price: 'Rp 24.000',
    rating: 5,
    image: '/cappuccino.jpg',
    category: 'coffee'
  },
  {
    id: 3,
    name: 'Flat White',
    price: 'Rp 26.000',
    rating: 5,
    image: '/flat-white.jpg',
    category: 'coffee'
  },
  {
    id: 4,
    name: 'Hazelnut Cold Brew',
    price: 'Rp 30.000',
    rating: 5,
    image: '/hazelnut-cold-brew.jpg',
    category: 'coffee'
  },
  {
    id: 5,
    name: 'Croissant Butter',
    price: 'Rp 18.000',
    rating: 5,
    image: '/croissant.jpg',
    category: 'food'
  },
  {
    id: 6,
    name: 'Chocolate Fudge Cake',
    price: 'Rp 35.000',
    rating: 5,
    image: '/chocolate-fudge-cake.jpg',
    category: 'food'
  }
]

export function MenuHighlights() {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)

  const orderViaWhatsApp = (itemName: string) => {
    const message = `Halo Nyhavn Coffee, saya ingin memesan ${itemName}`
    window.open(`https://wa.me/628123456789?text=${encodeURIComponent(message)}`, '_blank')
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-amber-400' : 'text-white/30'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))
  }

  return (
    <section id="menu" className="py-20 px-6 bg-linear-to-b from-[#1a2332] to-[#0A0F14] grain-texture">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Menu Highlights
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-amber-600 mx-auto mb-6" />
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Top 6 Best Sellers — Pilihan favorit pelanggan setia kami
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <div
              key={item.id}
              className="animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <GlassCard 
                blur="lg" 
                opacity="medium" 
                className={`overflow-hidden transition-all duration-300 hover:scale-105 ${
                  hoveredItem === item.id ? 'shadow-2xl shadow-amber-500/20' : ''
                }`}
              >
                {/* Product Image */}
                <div className="relative h-48 overflow-hidden">
                  <div 
                    className="w-full h-full transition-transform duration-500"
                    style={{
                      backgroundImage: `url('${item.image}')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      transform: hoveredItem === item.id ? 'scale(1.1)' : 'scale(1)'
                    }}
                  />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md ${
                      item.category === 'coffee' 
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' 
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    }`}>
                      {item.category === 'coffee' ? '☕ Coffee' : '🥐 Pastry'}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  {hoveredItem === item.id && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300">
                      <GlassButton 
                        variant="primary" 
                        size="sm"
                        onClick={() => orderViaWhatsApp(item.name)}
                      >
                        Quick Order
                      </GlassButton>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-white">{item.name}</h3>
                    <span className="text-amber-400 font-bold">{item.price}</span>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex">
                      {renderStars(item.rating)}
                    </div>
                    <span className="text-white/60 text-sm">({item.rating}.0)</span>
                  </div>

                  {/* Order Button */}
                  <GlassButton 
                    variant="outline" 
                    size="sm"
                    className="w-full"
                    onClick={() => orderViaWhatsApp(item.name)}
                    external
                  >
                    Order via WhatsApp
                  </GlassButton>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="text-center mt-16 animate-fadeInUp">
          <GlassCard blur="md" opacity="light" className="p-8 max-w-md mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Lihat Menu Lengkap
            </h3>
            <p className="text-white/70 mb-6">
              Temukan lebih banyak pilihan kopi dan pastry favorit Anda
            </p>
            <GlassButton 
              variant="primary" 
              className="w-full"
              onClick={() => {
                const message = "Halo Nyhavn Coffee, saya ingin melihat menu lengkap"
                window.open(`https://wa.me/628123456789?text=${encodeURIComponent(message)}`, '_blank')
              }}
              external
            >
              View Full Menu
            </GlassButton>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}