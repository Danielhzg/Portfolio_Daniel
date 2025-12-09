const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const name = form.querySelector('input[type="text"]').value
    const email = form.querySelector('input[type="email"]').value
    const message = form.querySelector('textarea').value
    
    const subject = encodeURIComponent(`Message from ${name} - Portfolio Contact`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)
    
    window.location.href = `mailto:danielhagantaginting@gmail.com?subject=${subject}&body=${body}`
  }

  const contactInfo = [
    { icon: '📧', title: 'Email', content: 'danielhagantaginting@gmail.com' },
    { icon: '📱', title: 'Phone', content: '+62 823-6037-3197' },
    { icon: '📍', title: 'Location', content: 'Medan, Sumatera Utara, Indonesia' }
  ]

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Tertarik untuk berkolaborasi? Mari kita bicara!
        </p>
        <div className="contact-content">
          <div className="contact-info">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-item">
                <div className="contact-icon">{info.icon}</div>
                <div>
                  <h3>{info.title}</h3>
                  <p>{info.content}</p>
                </div>
              </div>
            ))}
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <textarea placeholder="Your Message" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact

