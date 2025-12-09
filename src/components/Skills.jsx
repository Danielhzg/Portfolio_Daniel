import { useEffect, useRef } from 'react'

const Skills = () => {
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

  const skillCategories = [
    {
      category: 'Programming Language',
      icon: '💻',
      skills: [
        { title: 'JavaScript', icon: '/javascript.svg' },
        { title: 'Python', icon: '/python.svg' },
        { title: 'Java', icon: '/java.svg' },
        { title: '', icon: '/c.svg' },
        { title: '', icon: '/csharp.svg', className: 'csharp-icon' },
        { title: '', icon: '/php.svg' }
      ]
    },
    {
      category: 'Database Management',
      icon: '🗄️',
      skills: [
        { title: 'MySQL', icon: '/mysql.svg' },
        { title: 'PostgreSQL', icon: '/postgresql.svg' },
        { title: 'MongoDB', icon: '/mongodb.svg' },
        { title: 'SQLyog', icon: '/sqlyog.svg' }
      ]
    },
    {
      category: 'Web Development',
      icon: '🌐',
      skills: [
        { title: 'HTML5', icon: '/html.svg' },
        { title: 'CSS3', icon: '/css.svg' },
        { title: 'React.js', icon: '/reactjs.svg' },
        { title: 'Next.js', icon: '/nextjs.svg' },
        { title: 'Vite', icon: '/vite.svg' },
        { title: 'Tailwind', icon: '/tailwind.svg' },
        { title: 'Bootstrap', icon: '/bootstrap.svg' },
        { title: 'Node.js', icon: '/nodejs.svg' },
        { title: 'Laravel', icon: '/laravel.svg' }
      ]
    },
    {
      category: 'Mobile Development',
      icon: '📱',
      skills: [
        { title: 'Flutter', icon: '/flutter.svg' },
        { title: 'Dart', icon: '/dart.svg' },
        { title: 'Golang', icon: '/golang.svg' }
      ]
    },
    {
      category: 'Cloud & Tools',
      icon: '☁️',
      skills: [
        { title: 'Firebase', icon: '/firebase.svg' },
        { title: 'Google Cloud', icon: '/googlecloud.svg' },
        { title: 'Git', icon: '/git.svg' },
        { title: 'GitHub', icon: '/github.svg' },
        { title: 'Postman', icon: '/postman.svg' },
        { title: 'Trello', icon: '/trello.svg' },
        { title: 'Figma', icon: '/figma.svg' },
        { title: 'Canva', icon: '/canva.svg' },
        { title: 'Balsamiq', icon: '/balsamiq.svg' }
      ]
    }
  ]

  const categoryRows = [
    [skillCategories[0], skillCategories[1]],
    [skillCategories[2], skillCategories[3]],
    [skillCategories[4]]
  ]

  return (
    <section id="skills" className="skills">
      <canvas ref={tweenCanvasRef} className="skills-tween-canvas" aria-hidden="true" />
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <p className="section-subtitle skill-subtitle">Skills and tools that I can use.</p>
        {categoryRows.map((row, rowIndex) => (
          <div key={rowIndex} className="skill-category-row">
            {row.map((category, categoryIndex) => (
              <div key={categoryIndex} className="skill-category">
                <div className="skill-category-header">
                  <div className="skill-category-icon">{category.icon}</div>
                  <div className="skill-category-info">
                    <h3 className="skill-category-title">{category.category}</h3>
                    <span className="skill-category-count">{category.skills.length} items</span>
                  </div>
                </div>
                <div className="skills-tags">
                  {category.skills.map((skill) => (
                    <div key={skill.title} className="skill-tag">
                      <div className="skill-tag-icon">
                        <img
                          src={skill.icon}
                          alt={skill.title}
                          loading="lazy"
                          className={skill.className || ''}
                        />
                      </div>
                      <span className="skill-tag-name">{skill.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills

