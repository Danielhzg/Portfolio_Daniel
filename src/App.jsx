import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ['home', 'about', 'education', 'skills', 'projects', 'certificates', 'contact']
      const offset = 120 // compensate fixed navbar height

      let closestSection = null
      let minDistance = Infinity

      sectionIds.forEach((id) => {
        const el = document.getElementById(id)
        if (!el) return

        const rect = el.getBoundingClientRect()
        // Only consider sections that are at least partially in viewport
        if (rect.bottom < 0 || rect.top > window.innerHeight) return

        const distance = Math.abs(rect.top - offset)
        if (distance < minDistance) {
          minDistance = distance
          closestSection = id
        }
      })

      if (closestSection) setActiveSection(closestSection)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActiveSection(id)
  }

  return (
    <div className="App">
      <Navbar scrollToSection={scrollToSection} activeSection={activeSection} />
      <Hero scrollToSection={scrollToSection} />
      <About />
      <Skills />
      <Projects />
      <Certificates />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
