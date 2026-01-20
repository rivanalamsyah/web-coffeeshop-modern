'use client'

import { GlassCard } from '@/components/ui/glass-card'
import { useState } from 'react'

interface Testimonial {
  id: number
  name: string
  role: string
  avatar: string
  rating: number
  content: string
  date: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah P.",
    role: "Digital Freelancer",
    avatar: "👩‍💼",
    rating: 5,
    content: "Nyhavn punya ambience paling cozy untuk kerja! WiFi stabil dan banyak power outlet. Kopinya juga enak banget.",
    date: "2 hari yang lalu"
  },
  {
    id: 2,
    name: "Budi K.",
    role: "Coffee Enthusiast",
    avatar: "👨‍🎓",
    rating: 5,
    content: "Latte artnya selalu sempurna! Cappuccino di sini yang terbaik yang pernah saya coba. Highly recommended!",
    date: "1 minggu yang lalu"
  },
  {
    id: 3,
    name: "Maya S.",
    role: "Content Creator",
    avatar: "👩‍🎨",
    rating: 5,
    content: "Perfect spot untuk foto-foto! Interiornya aesthetic banget dengan lighting yang bagus. Menu seasonal-nya juga unik.",
    date: "3 hari yang lalu"
  },
  {
    id: 4,
    name: "Rizky A.",
    role: "Student",
    avatar: "👨‍💻",
    rating: 5,
    content: "Study favorite! Tempatnya tenang, AC dingin, dan banyak pilihan makanan ringan. Student discount-nya juga membantu.",
    date: "5 hari yang lalu"
  }
]

export function TestimonialsSection() {
  const [hoveredTestimonial, setHoveredTestimonial] = useState<number | null>(null)

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-amber-400' : 'text-white/30'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))
  }

  return (
    <section id="testimonials" className="py-20 px-6 bg-linear-to-b from-[#1a2332] to-[#0A0F14] grain-texture">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Customer Testimonials
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-amber-600 mx-auto mb-6" />
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Apa kata pelanggan setia kami tentang pengalaman di Nyhavn Coffee
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredTestimonial(testimonial.id)}
              onMouseLeave={() => setHoveredTestimonial(null)}
            >
              <GlassCard 
                blur="lg" 
                opacity="medium" 
                className={`p-6 h-full transition-all duration-300 cursor-pointer ${
                  hoveredTestimonial === testimonial.id 
                    ? 'scale-105 shadow-2xl shadow-amber-500/20' 
                    : 'hover:scale-102'
                }`}
              >
                {/* Avatar and Name */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{testimonial.name}</h3>
                    <p className="text-white/60 text-sm">{testimonial.role}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex mb-3">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Testimonial Content */}
                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  "{testimonial.content}"
                </p>

                {/* Date */}
                <div className="flex items-center justify-between">
                  <span className="text-white/50 text-xs">{testimonial.date}</span>
                  {hoveredTestimonial === testimonial.id && (
                    <svg className="w-4 h-4 text-amber-400 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </GlassCard>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { number: "4.9", label: "Average Rating", icon: "⭐" },
            { number: "2,500+", label: "Happy Customers", icon: "😊" },
            { number: "15+", label: "Coffee Variants", icon: "☕" },
            { number: "99%", label: "Satisfaction Rate", icon: "🎯" }
          ].map((stat, index) => (
            <GlassCard
              key={index}
              blur="md"
              opacity="light"
              className="p-6 text-center animate-fadeInUp"
              style={{ animationDelay: `${(index + 4) * 0.1}s` }}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-amber-400 mb-1">{stat.number}</div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </GlassCard>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center animate-fadeInUp">
          <GlassCard blur="lg" opacity="medium" className="p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Bergabung dengan Ratusan Pelanggan Bahagia
            </h3>
            <p className="text-white/70 mb-6">
              Datang dan rasakan sendiri pengalaman kopi Scandinavian yang autentik
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const menuSection = document.getElementById('menu-highlights')
                  if (menuSection) {
                    menuSection.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className="px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-xl font-medium transition-all duration-300 hover:from-amber-700 hover:to-amber-800 hover:shadow-lg hover:shadow-amber-500/25 hover:scale-105"
              >
                Try Our Coffee
              </button>
              <button
                onClick={() => {
                  const message = "Halo Nyhavn Coffee, saya tertarik untuk mencoba kopi Anda"
                  window.open(`https://wa.me/628123456789?text=${encodeURIComponent(message)}`, '_blank')
                }}
                className="px-6 py-3 bg-white/15 text-white rounded-xl font-medium transition-all duration-300 hover:bg-white/25 hover:shadow-lg hover:scale-105 backdrop-blur-md border border-white/20"
              >
                Contact Us
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}