'use client'

import { GlassCard } from '@/components/ui/glass-card'
import { useState } from 'react'

interface GalleryImage {
  id: number
  src: string
  title: string
  category: string
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: '/coffee-interior-1.jpg',
    title: 'Main Interior',
    category: 'Interior'
  },
  {
    id: 2,
    src: '/coffee-bar.jpg',
    title: 'Coffee Bar',
    category: 'Bar Area'
  },
  {
    id: 3,
    src: '/seating-area.jpg',
    title: 'Seating Area',
    category: 'Lounge'
  },
  {
    id: 4,
    src: '/lighting.jpg',
    title: 'Ambient Lighting',
    category: 'Atmosphere'
  },
  {
    id: 5,
    src: '/latte-art.jpg',
    title: 'Latte Art',
    category: 'Craft'
  },
  {
    id: 6,
    src: '/cappuccino.jpg',
    title: 'Perfect Cappuccino',
    category: 'Coffee'
  }
]

export function InteriorGallerySection() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  return (
    <section id="gallery" className="py-20 px-6 bg-linear-to-b from-[#0A0F14] to-[#1a2332] grain-texture">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Interior & Ambience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-amber-600 mx-auto mb-6" />
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Rasakan kehangatan dan kenyamanan Scandinavian design di setiap sudut kafe kami
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedImage(image)}
            >
              <div 
                className="aspect-square w-full h-full transition-transform duration-500 group-hover:scale-110"
                style={{
                  backgroundImage: `url('${image.src}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-semibold text-lg">{image.title}</h3>
                  <p className="text-amber-400 text-sm">{image.category}</p>
                </div>
              </div>

              {/* Category Badge */}
              <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {image.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            {
              icon: '🪑',
              title: 'Comfortable Seating',
              description: 'Ergonomic chairs dan cozy sofas'
            },
            {
              icon: '💡',
              title: 'Warm Lighting',
              description: 'Perfect ambiance untuk setiap mood'
            },
            {
              icon: '🔌',
              title: 'Power Outlets',
              description: 'Available di setiap meja'
            },
            {
              icon: '📶',
              title: 'High-Speed WiFi',
              description: 'Stable dan cepat untuk kerja'
            }
          ].map((feature, index) => (
            <GlassCard
              key={index}
              blur="md"
              opacity="light"
              className="p-6 text-center hover:scale-105 transition-transform duration-300 animate-fadeInUp"
              style={{ animationDelay: `${(index + 6) * 0.1}s` }}
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
              <p className="text-white/60 text-sm">{feature.description}</p>
            </GlassCard>
          ))}
        </div>

        {/* Visit Us CTA */}
        <div className="text-center animate-fadeInUp">
          <GlassCard blur="lg" opacity="medium" className="p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Experience the Nyhavn Atmosphere
            </h3>
            <p className="text-white/70 mb-6">
              Datang dan rasakan sendiri kehangatan kopi Scandinavian yang autentik
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const locationSection = document.getElementById('location-hours')
                  if (locationSection) {
                    locationSection.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className="px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-xl font-medium transition-all duration-300 hover:from-amber-700 hover:to-amber-800 hover:shadow-lg hover:shadow-amber-500/25 hover:scale-105"
              >
                Visit Us
              </button>
              <button
                onClick={() => {
                  const message = "Halo Nyhavn Coffee, saya ingin reservasi meja"
                  window.open(`https://wa.me/628123456789?text=${encodeURIComponent(message)}`, '_blank')
                }}
                className="px-6 py-3 bg-white/15 text-white rounded-xl font-medium transition-all duration-300 hover:bg-white/25 hover:shadow-lg hover:scale-105 backdrop-blur-md border border-white/20"
              >
                Reserve Table
              </button>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <GlassCard blur="xl" opacity="medium" className="overflow-hidden">
              <div className="relative aspect-video">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h3>
                <p className="text-amber-400">{selectedImage.category}</p>
              </div>
            </GlassCard>
          </div>
        </div>
      )}
    </section>
  )
}