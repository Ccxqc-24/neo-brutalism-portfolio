import React from 'react'

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative dot-pattern py-16 sm:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Left Column - Text Content (60%) */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold mb-4 sm:mb-6 text-text-primary">
              你好，我是<span className="text-text-primary">陈晨</span>。
            </h1>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold mb-6 sm:mb-8 text-text-primary">
              欢迎来到我的个人空间
            </h2>
            
            {/* Sub-headline */}
            <p className="text-base sm:text-lg lg:text-xl mb-8 sm:mb-12 max-w-2xl text-text-secondary">
              这个页面涵盖了我个人的所有内容，<br />接下来我将以最短的时间向你介绍我自己。
            </p>
            
            {/* CTA Button */}
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-text-primary text-white font-medium text-base sm:text-lg px-8 sm:px-12 py-3 sm:py-4 rounded-xl shadow-soft hover:shadow-soft-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              联系我
            </button>
          </div>

          {/* Right Column - Profile Image (40%) */}
          <div className="lg:col-span-2 flex items-center justify-center">
            <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full border-3 border-black shadow-soft overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 relative">
              <img 
                src="/profile.png" 
                alt="个人形象照" 
                className="w-full h-full object-cover"
                style={{ 
                  transform: 'scale(1.0) translateY(0%)',
                  transformOrigin: 'center center'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

