import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import Models from './components/Models'
import Features from './components/Features'
import Energy from './components/Energy'
import Charging from './components/Charging'
import Footer from './components/Footer'

function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <div className="relative">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-nexa-accent z-50 origin-left"
        style={{ scaleX }}
      />

      <Header />
      <Hero />
      <Models />
      <Features />
      <Energy />
      <Charging />
      <Footer />

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-nexa-accent p-3 rounded-full shadow-lg hover:bg-red-700 transition-all z-40"
      >
        ↑
      </button>
    </div>
  )
}

export default App