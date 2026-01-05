import React from 'react'

const Header = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-bento-bg/80 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <div className="text-xl sm:text-2xl font-semibold text-text-primary">
            陈晨的个人说明书
          </div>
          <nav className="hidden md:flex gap-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              关于
            </button>
            <button
              onClick={() => scrollToSection('experience')}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              工作经历
            </button>
            <button
              onClick={() => scrollToSection('hobbies')}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              爱好
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              联系
            </button>
          </nav>
          <div className="md:hidden">
            <button className="text-text-primary text-lg">☰</button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

