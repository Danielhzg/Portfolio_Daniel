import { useEffect, useRef, useState } from 'react'

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null)
  const tweenCanvasRef = useRef(null)

  useEffect(() => {
    const canvas = tweenCanvasRef.current
    const createjs = window.createjs
    if (!canvas || !createjs) return

    const ctx = canvas.getContext('2d')
    let squares = []

    const createSquares = () => {
      squares = []
      const { width, height } = canvas
      const count = Math.max(12, Math.floor(width / 80))

      for (let i = 0; i < count; i++) {
        const size = 10 + Math.random() * 14
        const startX = -size - Math.random() * width
        const sq = {
          x: startX,
          y: Math.random() * height,
          size,
          alpha: 0.08 + Math.random() * 0.18
        }

        squares.push(sq)

        const duration = 8000 + Math.random() * 6000
        createjs.Tween.get(sq, { loop: true })
          .to({ x: width + size }, duration)
          .set({ x: -size })
      }
    }

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      squares.forEach((sq) => createjs.Tween.removeTweens(sq))
      createSquares()
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      squares.forEach((sq) => {
        ctx.fillStyle = `rgba(0, 204, 255, ${sq.alpha})`
        ctx.fillRect(sq.x, sq.y, sq.size, sq.size)
      })
    }

    createjs.Ticker.framerate = 60
    createjs.Ticker.addEventListener('tick', draw)
    window.addEventListener('resize', resize)
    resize()

    return () => {
      squares.forEach((sq) => createjs.Tween.removeTweens(sq))
      createjs.Ticker.removeEventListener('tick', draw)
      window.removeEventListener('resize', resize)
    }
  }, [])

  // Organize certificates: Full Stack first, then arrange so same issuer don't appear in same row
  // Assuming 3 columns per row
  const certificates = [
    // Row 1: Full Stack first
    {
      title: 'Full Stack Web Development Specialization',
      issuer: 'IBM / Coursera',
      date: '2025',
      image: '/sertifikasi/Full stack coursera.jpeg',
      file: '/sertifikasi/Full stack coursera.jpeg',
      type: 'image',
      description:
        'Comprehensive full stack web development specialization covering front-end and back-end technologies, database management, and deployment strategies for building complete web applications.'
    },
    // Row 1: Different issuer
    {
      title: 'Flutter - Mobile App Development Bootcamp',
      issuer: 'Sanbercode',
      date: 'Feb–Mar 2025',
      image: '/sertifikasi/Mobile APP(sanbercode)_page-0001.jpg',
      file: '/sertifikasi/Mobile APP(sanbercode)_page-0001.jpg',
      type: 'image',
      description:
        'Flutter Mobile App Development Bootcamp by Sanbercode (Feb 10th – Mar 08th 2025) focusing on mobile application development using Flutter from design to fully functional applications.'
    },
    // Row 1: Different issuer
    {
      title: 'Google Data Analytics Professional Certificate',
      issuer: 'Google / Coursera',
      date: 'Sep 25, 2025',
      image: '/sertifikasi/Google Data Analytics.jpeg',
      file: '/sertifikasi/Google Data Analytics.jpeg',
      type: 'image',
      description:
        'Online non-credit professional certificate consisting of 8 Google courses on data analytics fundamentals, from collecting, cleaning, analyzing, to visualizing data using spreadsheets, SQL, Tableau, and R for data-driven decision making.'
    },
    // Row 2: Different from Row 1
    {
      title: 'Machine Learning Certificate',
      issuer: 'Stanford Online & DeepLearning.AI / Coursera',
      date: 'Nov 26, 2025',
      image: '/sertifikasi/Machine Learning.jpeg',
      file: '/sertifikasi/Machine Learning.jpeg',
      type: 'image',
      description:
        'Machine Learning specialization covering supervised learning (regression, classification), advanced learning algorithms, unsupervised learning, recommender systems, and reinforcement learning to solve real-world problems.'
    },
    // Row 2: Different issuer (Udemy)
    {
      title: 'Python Programming - Complete Course',
      issuer: 'Udemy',
      date: '2025',
      image: '/sertifikasi/pyhton udemy_page-0001.jpg',
      file: '/sertifikasi/pyhton udemy_page-0001.jpg',
      type: 'image',
      description:
        'Complete Python programming course covering fundamentals, data structures, object-oriented programming, and practical applications for software development.'
    },
    // Row 2: Different issuer
    {
      title: 'Intro to Data Analytics Mini Course',
      issuer: 'RevoU',
      date: 'Dec 30, 2022',
      image: '/sertifikasi/daniel-ginting-certificate intro data analytics_page-0001.jpg',
      file: '/sertifikasi/daniel-ginting-certificate intro data analytics_page-0001.jpg',
      type: 'image',
      description:
        'One-week mini course on Introduction to Data Analytics covering data analysis fundamentals, key data analytics concepts, and how to use data to answer business questions.'
    },
    // Row 3: Different issuer
    {
      title: 'Google I/O Extended Medan 2025 - Participation',
      issuer: 'GDG Medan & WTM Medan',
      date: 'Jul 12, 2025',
      image: '/sertifikasi/GOOGA252040126-Daniel Haganta Ginting_page-0001.jpg',
      file: '/sertifikasi/GOOGA252040126-Daniel Haganta Ginting_page-0001.jpg',
      type: 'image',
      description:
        'Certificate of Participation for Google I/O Extended Medan 2025 organized by Google Developer Group Medan, as appreciation for participation and contribution to the community.'
    },
    // Row 3: Different issuer (Udemy)
    {
      title: 'Python for Data Science',
      issuer: 'Udemy',
      date: '2025',
      image: '/sertifikasi/pyhton for data science_page-0001.jpg',
      file: '/sertifikasi/pyhton for data science_page-0001.jpg',
      type: 'image',
      description:
        'Comprehensive Python course focused on data science applications, including data manipulation, analysis, visualization, and machine learning using popular libraries like pandas, numpy, and matplotlib.'
    },
    // Row 3: Different issuer (Udemy)
    {
      title: 'SQL Mastery Course',
      issuer: 'Udemy',
      date: '2025',
      image: '/sertifikasi/SQL(udemy)_page-0001.jpg',
      file: '/sertifikasi/SQL(udemy)_page-0001.jpg',
      type: 'image',
      description:
        'Complete SQL course covering database design, querying, joins, subqueries, stored procedures, and advanced database management techniques for efficient data retrieval and manipulation.'
    },
    // Row 4: Different issuer (Udemy)
    {
      title: 'HTML & CSS Complete Course',
      issuer: 'Udemy',
      date: '2025',
      image: '/sertifikasi/html & css udemy_page-0001.jpg',
      file: '/sertifikasi/html & css udemy_page-0001.jpg',
      type: 'image',
      description:
        'Comprehensive HTML and CSS course covering semantic markup, responsive design, modern CSS features, flexbox, grid layout, and best practices for building beautiful web interfaces.'
    },
    // Row 4: Different issuer (Udemy) - last row, only 2 items
    {
      title: 'HTML Fundamentals',
      issuer: 'Udemy',
      date: '2025',
      image: '/sertifikasi/html_page-0001.jpg',
      file: '/sertifikasi/html_page-0001.jpg',
      type: 'image',
      description:
        'Fundamental HTML course covering semantic HTML5 elements, forms, accessibility, and modern web development practices for creating well-structured web pages.'
    }
  ]

  return (
    <section id="certificates" className="certificates">
      <canvas ref={tweenCanvasRef} className="certificates-tween-canvas" aria-hidden="true" />
      <div className="container">
        <h2 className="section-title">My Certificates</h2>
        <p className="section-subtitle">
          Collection of certificates and achievements I have earned
        </p>
        <div className="certificates-grid">
          {certificates.map((certificate, index) => (
            <div
              key={index}
              className="certificate-card"
              onClick={() => setSelectedCertificate(certificate)}
            >
              <div className="certificate-image">
                <img src={certificate.image} alt={certificate.title} loading="lazy" />
              </div>
              <div className="certificate-content">
                <h3>{certificate.title}</h3>
                <p className="certificate-issuer">{certificate.issuer}</p>
                {certificate.date && <p className="certificate-date">{certificate.date}</p>}
                <p className="certificate-description">{certificate.description}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedCertificate && (
          <div
            className="certificate-modal-overlay"
            onClick={() => setSelectedCertificate(null)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
              zIndex: 50
            }}
          >
            <div
              className="certificate-modal"
              onClick={(e) => {
                e.stopPropagation()
              }}
              style={{
                position: 'relative',
                width: '80vw',
                maxWidth: '960px',
                height: 'auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'transparent',
                boxShadow: 'none'
              }}
            >
              <button
                type="button"
                className="certificate-modal-close"
                onClick={() => setSelectedCertificate(null)}
                style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  background: 'rgba(0,0,0,0.7)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '999px',
                  width: '32px',
                  height: '32px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px'
                }}
              >
                ✕
              </button>
              <div className="certificate-modal-preview">
                {selectedCertificate.type === 'image' ? (
                  <img
                    src={selectedCertificate.file}
                    alt={selectedCertificate.title}
                    loading="lazy"
                    style={{
                      maxHeight: '70vh',
                      maxWidth: '90%',
                      width: 'auto',
                      height: 'auto',
                      objectFit: 'contain',
                      borderRadius: '12px',
                      boxShadow: '0 12px 30px rgba(0, 0, 0, 0.5)'
                    }}
                  />
                ) : (
                  <iframe
                    src={`${selectedCertificate.file}#toolbar=0&navpanes=0&scrollbar=0&zoom=page-fit`}
                    title={selectedCertificate.title}
                    loading="lazy"
                    style={{
                      width: '90vw',
                      maxWidth: '1100px',
                      height: '80vh',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 12px 30px rgba(0, 0, 0, 0.5)',
                      backgroundColor: '#000',
                      margin: '0 auto'
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Certificates

