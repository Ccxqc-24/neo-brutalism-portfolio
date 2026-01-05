import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Marquee from './components/Marquee'
import Hobbies from './components/Hobbies'
import SocialLinks from './components/SocialLinks'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-bento-bg">
      <Header />
      <Hero />
      <About />
      <Marquee />
      <Experience />
      <Hobbies />
      <SocialLinks />
      <Footer />
    </div>
  )
}

export default App

