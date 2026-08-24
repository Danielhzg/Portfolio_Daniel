import { useState, useEffect, useRef } from 'react'

const ROLES = ['Full Stack Developer', 'Mobile Developer', 'Machine Learning Engineer']

const Hero = ({ scrollToSection }) => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const currentRole = ROLES[currentRoleIndex]
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    
    if (!isDeleting) {
      // Typing mode
      if (displayText.length < currentRole.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(currentRole.substring(0, displayText.length + 1))
        }, 100)
      } else {
        // Wait before deleting
        timeoutRef.current = setTimeout(() => {
          setIsDeleting(true)
        }, 2000)
      }
    } else {
      // Deleting mode
      if (displayText.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(currentRole.substring(0, displayText.length - 1))
        }, 50)
      } else {
        // Move to next role
        setIsDeleting(false)
        setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % ROLES.length)
      }
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [displayText, isDeleting, currentRoleIndex])



  return (
    <section id="home" className="hero">

      <div className="hero-grid-overlay" aria-hidden="true" />
      <div className="hero-container">
        <div className="hero-content">
          <div className="greeting">Hello, I'm Daniel Haganta Ginting</div>
          <div className="hero-title">
            <span className="typing-text">{displayText || '\u00A0'}</span>
          </div>
          <p className="hero-description">
            Hi everyone, I'm a Software Developer with 2 years of experience. I can currently build web and mobile applications and have knowledge & experience of machine learning. I can work alone or collaborate with a team.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => scrollToSection('projects')}>
              View My Work
            </button>
            <a href="mailto:danielhagantaginting@gmail.com?subject=Hello from Portfolio" className="btn-secondary">
              Get In Touch
            </a>
          </div>
          <div className="social-links">
            <a href="https://github.com/Danielhzg" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/danielhagantaginting/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.instagram.com/danielhzgtg/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="profile-card">
            <div className="profile-picture">
              <img src="/profile.jpg" alt="Profile" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
