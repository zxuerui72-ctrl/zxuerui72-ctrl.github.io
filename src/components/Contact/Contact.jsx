import React from 'react'
import BentoCard from '../common/BentoCard'
import './Contact.css'

const SOCIAL_LINKS = [
  { icon: 'mail', label: 'Email', sub: 'Connect', href: 'mailto:hello@zhangxuerui.com' },
  { icon: 'link', label: 'LinkedIn', sub: 'Network', href: '#' },
  { icon: 'code', label: 'GitHub', sub: 'Source', href: '#' },
  { icon: 'chat', label: 'WeChat', sub: 'Ping', href: '#' },
]

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <header className="contact__header">
          <h2 className="text-headline-xl text-gradient contact__title">
            Let&apos;s Build Something Exceptional
          </h2>
          <p className="text-body-lg text-muted contact__subtitle">
            Have a vision that needs technical mastery? Reach out through any of the platforms
            below or use the form to start a conversation about your next high-impact project.
          </p>
        </header>

        <div className="contact__grid">
          <BentoCard className="contact__form-card">
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__form-row">
                <div className="input-group">
                  <label htmlFor="name">Name</label>
                  <input id="name" className="input-field" type="text" placeholder="John Doe" />
                </div>
                <div className="input-group">
                  <label htmlFor="email">Email</label>
                  <input id="email" className="input-field" type="email" placeholder="john@example.com" />
                </div>
              </div>
              <div className="input-group">
                <label htmlFor="subject">Subject</label>
                <input id="subject" className="input-field" type="text" placeholder="Project Inquiry" />
              </div>
              <div className="input-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  className="input-field contact__textarea"
                  rows={4}
                  placeholder="Tell me about your vision..."
                />
              </div>
              <button type="submit" className="btn-primary btn-shine contact__submit">
                Send Message
                <span className="material-symbols-outlined">send</span>
              </button>
            </form>
          </BentoCard>

          <div className="contact__sidebar">
            <div className="contact__social-grid">
              {SOCIAL_LINKS.map((link) => (
                <BentoCard key={link.label} className="contact__social-card">
                  <a href={link.href} className="contact__social-link">
                    <span className="material-symbols-outlined text-primary contact__social-icon">
                      {link.icon}
                    </span>
                    <div>
                      <p className="text-label-md text-muted">{link.label}</p>
                      <p className="text-body-md">{link.sub}</p>
                    </div>
                  </a>
                </BentoCard>
              ))}
            </div>

            <BentoCard className="contact__availability">
              <div className="contact__pulse">
                <span className="contact__pulse-ring" />
                <span className="contact__pulse-dot" />
              </div>
              <span className="text-label-md">Available for new projects</span>
            </BentoCard>
          </div>

          <BentoCard className="contact__banner">
            <div className="gradient-placeholder">
              <div className="gradient-placeholder__grid" />
            </div>
            <div className="gradient-placeholder__overlay" />
            <div className="contact__banner-content">
              <h3 className="text-headline-md">Global Operations</h3>
              <p className="text-body-md text-muted">Based in Singapore, collaborating worldwide.</p>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}

export default Contact
