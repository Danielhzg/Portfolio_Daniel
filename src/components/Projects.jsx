import { useState } from 'react'

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      title: 'Bloom Bouquet',
      description:
        'Bloom Bouquet is a Flutter-based mobile application used to order various types of flower bouquets online. The app provides product catalogs, item details, shopping cart, and checkout process, making it easy for users to select and purchase bouquets quickly and practically. It integrates payment with Midtrans through Android devices and uses a website for admin to manage the application.',
      poster: '/Bloom_bouqet poster.webp',
      technologies: [
        {
          name: 'Flutter',
          description: 'Flutter in the Bloom Bouquet project is used as the main framework for building mobile applications that run on Android.'
        },
        {
          name: 'Laravel',
          description: 'Laravel in the Bloom Bouquet project is used as the main backend that handles all server logic processes, data processing, and communication between the Flutter mobile application and the database.'
        },
        {
          name: 'PostgreSQL',
          description: 'For database management.'
        }
      ],
      features: [
        'Ordering System',
        'Order Management',
        'Chat & Notification Features',
        'Shopping Cart Management',
        'Product Management',
        'Account Management',
        'Reports and Customer Data',
        'Real-time Payment Feature',
        'Product Information and Update System'
      ],
      links: {
        code: 'https://github.com/Danielhzg/Bloom_Bouqet'
      }
    },
    {
      title: 'Golden Spoon',
      description: 'Golden Spoon is a restaurant delivery service application project developed using Flutter. This application aims to provide ordering and food delivery services from the restaurant to customers.',
      poster: '/golden_spoon.webp',
      technologies: [
        {
          name: 'Flutter',
          description: 'Flutter is used as the main framework for building mobile delivery service applications that run on Android and iOS, providing responsive UI/UX and optimal performance.'
        },
        {
          name: 'Firebase',
          description: 'Firebase is used as a backend service that handles user authentication, real-time data storage, cloud messaging for notifications, and database management for menus, orders, and delivery status.'
        }
      ],
      features: [
        'User Registration / Login',
        'Select products/menu (food/drinks) for delivery',
        'Shopping Cart & Checkout',
        'Track Delivery Status',
        'Chat'
      ],
      links: {
    
        code: 'https://github.com/Danielhzg/Golden_Spoon.git'
      }
    },
    {
      title: 'Tv-Kita',
      description: 'Tv-Kita is a web-based application that functions as a movie/series catalog or visual media that allows users to search and display their favorite movies every day. The UI displays movie posters, release dates, genres, and ratings with a responsive display style.',
      poster: '/Tv-kita.webp',
      technologies: [
        { name: 'React', description: 'Main framework for building the UI.' },
        { name: 'Node.js', description: 'Used for package management, development scripts, and application building.' },
        
      ],
      features: [
        'Movie Search',
        'Complete Movie Information',
        
      ],
      links: {
      
        code: 'https://github.com/Danielhzg/Tv-Kita.git'
      }
    },
    {
      title: 'MyDiary',
      description: 'MyDiary is a personal note-taking application that allows users to record their thoughts, feelings, and daily activities in written entries. Users can register, log in, create, edit, and delete their own diary entries.',
      poster: '/MyDiary.webp',
      technologies: [
        { name: 'Flutter', description: 'For building the user interface' },
        { name: 'Firebase', description: 'For user authentication and data storage' },
      ],
      features: [
        'Add Notes',
        'Edit Notes',
        'Delete Notes',
        
      ],
      links: {
        code: 'https://github.com/Danielhzg/MyDiary.git'
      }
    },
    {
      title: 'GliomaNet',
      description: 'GliomaNet is a web application for brain tumor (glioma) classification based on a machine learning model. Users fill in manual inputs to see tumor classification predictions. This application displays the probability of each tumor class visually, featuring a modern and responsive UI, and I use a model that I trained myself.',
      poster: '/gliomaNet.webp',
      technologies: [
        { name: 'ReactJs', description: 'JavaScript framework for creating the UI' },
        { name: 'Vite', description: 'Provides a very fast local server' },
        { name: 'MLP (Multi-Layer Perceptron)', description: 'Used as one of the classification models' },
        { name: 'Python', description: 'Used for machine learning model development' },
       
      ],
      features: [
        'Classification Prediction',
        'Probability Visualization',
        
      ],
      links: {
        code: 'https://github.com/Danielhzg/GliomaNet.git'
      }
    },
    {
      title: 'SmartWaste Application',
      description: 'SmartWaste Application is a Flutter-based mobile application used for waste object detection using a custom Yolov11 model that I trained myself.',
      poster: '/Smartwaste_Application.webp',
      technologies: [
        { name: 'Flutter', description: 'For building the user interface' },
        { name: 'Yolov11 custom', description: 'Model I used for waste object detection.' },
        { name: 'Python', description: 'For training the custom Yolov11 model' },
       
      ],
      features: [
        'Waste Search Feature',
        'Waste Object Detection',
        'Application Usage FAQ',
        
      ],
      links: {
        code: 'https://github.com/Danielhzg/Smartwaste_Application.git'
      }
    },
    {
      title: 'TepiDanauBistro',
      description: 'Tepi Danau Bistro is a restaurant website designed to attract customers by displaying delicious dishes, premium facilities, and ease of making online reservations.',
      poster: '/TepiDanauBistro.webp',
      technologies: [
        { name: 'Laravel', description: 'For building the user interface and as backend' },
        { name: 'MySQL', description: 'For database management' },
       
      ],
      features: [
        'Order Food and Drinks',
        'Make Table Reservations',
        'View Food and Drink Menu',
        
      ],
      links: {
        code: 'https://github.com/Danielhzg/TepiDanauBistro.git'
      }
    }
  ]

  const openProject = (project) => {
    setSelectedProject(project)
    document.body.style.overflow = 'hidden'
  }

  const closeProject = () => {
    setSelectedProject(null)
    document.body.style.overflow = ''
  }

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="project-card"
              onClick={() => openProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' ? openProject(project) : null)}
            >
              <div className={`project-image ${project.poster ? 'with-poster' : ''}`}>
                {project.poster && (
                  <img src={project.poster} alt={project.title} className="project-poster" loading="lazy" />
                )}
                <div className="project-overlay">
                  <div className="project-links">
                    {project.links?.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        🔗 Live
                      </a>
                    )}
                    {project.links?.code && (
                      <a
                        href={project.links.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        💻 Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <div key={tech.name} className="project-tech-item">
                      <span>{tech.name}</span>
                      <p>{tech.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedProject && (
        <div className="project-modal" onClick={closeProject}>
          <div className="project-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="project-modal-close" onClick={closeProject} aria-label="Close project detail">
              ✕
            </button>
            <span className="project-modal-label">Project Detail</span>
            <h3>{selectedProject.title}</h3>
            <p className="project-modal-description">{selectedProject.description}</p>
            <div className="project-modal-tech">
              {selectedProject.technologies.map((tech) => (
                <div key={tech.name} className="project-tech-item">
                  <span>{tech.name}</span>
                  <p>{tech.description}</p>
                </div>
              ))}
            </div>
            {selectedProject.features && (
              <div className="project-modal-section">
                <h4>Main Features</h4>
                <ul className="project-feature-list">
                  {selectedProject.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
            {(selectedProject.links?.live || selectedProject.links?.code) && (
              <div className="project-modal-links">
                {selectedProject.links?.live && (
                  <a href={selectedProject.links.live} target="_blank" rel="noopener noreferrer">
                    🔗 View Live
                  </a>
                )}
                {selectedProject.links?.code && (
                  <a href={selectedProject.links.code} target="_blank" rel="noopener noreferrer">
                    💻 View Code
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects

