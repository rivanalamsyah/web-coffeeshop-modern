'use client'

import { GlassCard } from '@/components/ui/glass-card'
import { GlassButton } from '@/components/ui/glass-card'
import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface SeasonalDrink {
  id: number
  name: string
  description: string
  price: string
  season: 'winter' | 'summer' | 'fall'
  image: string
  ingredients: string[]
  badge: string
}

const seasonalDrinks: SeasonalDrink[] = [
  {
    id: 1,
    name: 'Winter Maple Latte',
    description: 'Rich espresso dengan maple syrup asli dan whipped cream',
    price: 'Rp 32.000',
    season: 'winter',
    image: '/winter-maple-latte.jpg',
    ingredients: ['Espresso', 'Maple Syrup', 'Steamed Milk', 'Whipped Cream'],
    badge: '❄️ Winter Special'
  },
  {
    id: 2,
    name: 'Caramel Cinnamon Macchiato',
    description: 'Layered perfection dengan caramel dan cinnamon',
    price: 'Rp 30.000',
    season: 'fall',
    image: '/caramel-cinnamon-macchiato.jpg',
    ingredients: ['Espresso', 'Caramel Sauce', 'Cinnamon', 'Vanilla Syrup'],
    badge: '🍂 Fall Favorite'
  },
  {
    id: 3,
    name: 'Peach Jasmine Cold Brew',
    description: 'Refreshing cold brew dengan peach dan jasmine',
    price: 'Rp 28.000',
    season: 'summer',
    image: '/peach-jasmine-cold-brew.jpg',
    ingredients: ['Cold Brew', 'Peach Syrup', 'Jasmine Tea', 'Sparkling Water'],
    badge: '🌸 Summer Refresh'
  }
]

export function SeasonalDrinksSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % seasonalDrinks.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + seasonalDrinks.length) % seasonalDrinks.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % seasonalDrinks.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const orderViaWhatsApp = (drinkName: string) => {
    const message = `Halo Nyhavn Coffee, saya ingin memesan ${drinkName}`
    window.open(`https://wa.me/628123456789?text=${encodeURIComponent(message)}`, '_blank')
  }

  const currentDrink = seasonalDrinks[currentIndex]

  const getSeasonColors = (season: string) => {
    const seasonMap = {
      winter: {
        bg: 'from-blue-500/20 to-indigo-600/20',
        border: 'border-blue-500/30',
        text: 'text-blue-400',
        glow: 'shadow-blue-500/20'
      },
      summer: {
        bg: 'from-pink-500/20 to-rose-600/20',
        border: 'border-pink-500/30',
        text: 'text-pink-400',
        glow: 'shadow-pink-500/20'
      },
      fall: {
        bg: 'from-orange-500/20 to-amber-600/20',
        border: 'border-orange-500/30',
        text: 'text-orange-400',
        glow: 'shadow-orange-500/20'
      }
    }
    return seasonMap[season as keyof typeof seasonMap] || seasonMap.winter
  }

  const seasonColors = getSeasonColors(currentDrink.season)

  return (
    <section id="seasonal" className="py-20 px-6 bg-linear-to-b from-[#1a2332] to-[#0A0F14] grain-texture">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Seasonal Signature Drinks
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-amber-600 mx-auto mb-6" />
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Minuman eksklusif musiman — Nikmati keunikan rasa setiap musim
          </p>
        </div>

        {/* Main Carousel */}
        <div className="relative animate-fadeInUp">
          <GlassCard 
            blur="xl" 
            opacity="medium" 
            className={`overflow-hidden bg-gradient-to-br ${seasonColors.bg} border ${seasonColors.border}`}
            glow={true}
          >
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Left - Image */}
              <div className="relative h-96 lg:h-full min-h-[400px] overflow-hidden">
                <div 
                  className="w-full h-full transition-all duration-1000 ease-in-out"
                  style={{
                    backgroundImage: `url('${currentDrink.image}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                />
                
                {/* Season Badge */}
                <div className="absolute top-6 left-6">
                  <span className={`px-4 py-2 rounded-full text-sm font-medium backdrop-blur-md ${seasonColors.text} bg-white/10 border ${seasonColors.border}`}>
                    {currentDrink.badge}
                  </span>
                </div>
              </div>

              {/* Right - Content */}
              <div className="p-8 lg:p-12">
                <div className="mb-6">
                  <h3 className="text-3xl lg:text-4xl font-bold text-white mb-3">
                    {currentDrink.name}
                  </h3>
                  <p className={`text-2xl font-bold ${seasonColors.text} mb-4`}>
                    {currentDrink.price}
                  </p>
                  <p className="text-white/80 text-lg leading-relaxed">
                    {currentDrink.description}
                  </p>
                </div>

                {/* Ingredients */}
                <div className="mb-8">
                  <h4 className="text-white font-semibold mb-3">Ingredients:</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentDrink.ingredients.map((ingredient, index) => (
                      <span
                        key={index}
                        className={`px-3 py-1 rounded-full text-sm backdrop-blur-md ${seasonColors.text} bg-white/10 border ${seasonColors.border}`}
                      >
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <GlassButton 
                    variant="primary" 
                    onClick={() => orderViaWhatsApp(currentDrink.name)}
                    external
                  >
                    Order Now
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
                    See Full Menu
                  </GlassButton>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Navigation Controls */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-3 mt-8">
          {seasonalDrinks.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-amber-500 w-8' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Auto-play Toggle */}
        <div className="text-center mt-6">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="text-white/60 hover:text-white transition-colors text-sm"
          >
            {isAutoPlaying ? '⏸ Pause' : '▶ Play'} Auto-slideshow
          </button>
        </div>

        {/* Quick Preview Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {seasonalDrinks.map((drink, index) => (
            <div
              key={drink.id}
              className={`animate-fadeInUp cursor-pointer transition-all duration-300 ${
                index === currentIndex ? 'scale-105' : 'opacity-70 hover:opacity-100'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => goToSlide(index)}
            >
              <GlassCard 
                blur="md" 
                opacity="light" 
                className="p-6 text-center hover:scale-105 transition-transform duration-300"
              >
                <div className="relative h-32 mb-4 rounded-xl overflow-hidden">
                  <div 
                    className="w-full h-full"
                    style={{
                      backgroundImage: `url('${drink.image}')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  />
                </div>
                <h4 className="text-white font-semibold mb-2">{drink.name}</h4>
                <p className={`${getSeasonColors(drink.season).text} font-bold`}>{drink.price}</p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}