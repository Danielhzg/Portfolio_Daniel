const About = () => {
  const stats = [
    { number: '7+', label: 'Projects Completed' },
    { number: '2+', label: 'Years Experience' },
    { number: '11', label: 'Certificates' }
  ]

  const education = [
    {
      name: 'Institut Teknologi Del',
      degree: 'Diploma — Information Technology',
      period: 'Aug 2023 – Sep 2026 (Expected)',
      location: 'Laguboti, Toba, North Sumatra',
      logo: '/itdel.jpg',
      tags: ['Diploma (D3)', 'Active Student']
    },
    {
      name: 'SMAN 2 Lubuk Pakam',
      degree: 'Science Major',
      period: '2020 – 2023',
      location: 'Lubuk Pakam, North Sumatra',
      logo: '/SMAN 2.png',
      tags: ['High School', 'Science Major']
    }
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
            I'm a full-stack developer focused on developing efficient, scalable, and user-friendly web applications. With experience in various modern technologies and frameworks, I'm accustomed to building stable, scalable solutions that meet business needs. I always strive to prioritize the quality of my work and ensure that every feature I develop provides real value to users.
            </p>
            <p>
            I have a strong interest and experience in web and mobile application development. Proven understanding and experience in machine learning implementation. Strong teamwork skills, problem-solving abilities, an interest in new experiences, and an ability to adapt to new technologies.
            </p>
            <div className="about-cv-wrapper">
              <a
                href="/Daniel%20Haganta%20Ginting-resume.pdf"
                download="Daniel Haganta Ginting-resume.pdf"
                className="btn-primary"
              >
                📄 Unduh CV
              </a>
            </div>
            <div className="about-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <h3>{stat.number}</h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>

            <div id="education" className="about-education">
              <h3 className="about-education-title">Education</h3>
              <div className="education-timeline">
                <div className="education-line" />
                <div className="education-grid">
                  {education.map((item) => (
                    <div key={item.name} className="education-card">
                      <div className="education-logo">
                        <div className="education-logo-glow" />
                        <img src={item.logo} alt={item.name} loading="lazy" />
                      </div>
                      <div className="education-info">
                        <h4>{item.name}</h4>
                        <p className="education-degree">{item.degree}</p>
                        <p className="education-period">{item.period}</p>
                        <p className="education-location">{item.location}</p>
                        {item.tags && (
                          <div className="education-tags">
                            {item.tags.map((tag) => (
                              <span key={tag} className="education-tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

