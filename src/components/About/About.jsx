import React from 'react'
import BentoCard from '../common/BentoCard'
import './About.css'

const TECH_STACK = [
  { icon: 'code', label: 'Next.js' },
  { icon: 'terminal', label: 'TypeScript' },
  { icon: 'view_in_ar', label: 'Three.js' },
  { icon: 'palette', label: 'Tailwind CSS' },
]

const PHILOSOPHY = [
  {
    title: 'Precision',
    text: 'Accuracy in execution is non-negotiable. I believe that the smallest details define the integrity of the whole system.',
  },
  {
    title: 'Minimalism',
    text: "Clarity over decoration. By removing the unnecessary, I create space for what truly matters: the user's intent.",
  },
  {
    title: 'Purpose',
    text: "Every interaction must serve a goal. If it doesn't solve a problem or enhance understanding, it shouldn't exist.",
  },
]

function About() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="about" className="about">
      <div className="container">
        <header className="about__header">
          <div className="badge">
            <span className="badge-dot" />
            <span className="badge-text">About Me</span>
          </div>
          <h2 className="text-headline-xl reveal-text about__title">
            The Architect <br />
            <span className="text-primary-container">Behind the Code</span>
          </h2>
        </header>

        <div className="about__grid">
          <BentoCard className="about__story">
            <h3 className="text-headline-md">Digital Craftsmanship</h3>
            <p className="text-body-lg text-muted">
              I operate at the precise intersection where high-fidelity design meets robust
              engineering. As a digital architect, my mission is to transform abstract concepts
              into tangible digital experiences that feel as solid as physical architecture.
            </p>
            <p className="text-body-lg text-muted">
              With a background that balances the creative and the technical, I don&apos;t just
              build websites; I engineer systems. Every line of code is a structural beam, every
              pixel a deliberate choice in the service of clarity and purpose.
            </p>
            <div className="about__stats">
              <div className="about__stat">
                <span className="about__stat-value">5+</span>
                <span className="about__stat-label">Years Exp</span>
              </div>
              <div className="about__stat-divider" />
              <div className="about__stat">
                <span className="about__stat-value">40+</span>
                <span className="about__stat-label">Deployments</span>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="about__avatar-card">
            <div className="avatar-placeholder">
              <span className="avatar-placeholder__initials">ZX</span>
            </div>
          </BentoCard>
        </div>

        <div className="about__tech-grid">
          {TECH_STACK.map((tech) => (
            <BentoCard key={tech.label} className="about__tech-card">
              <div className="about__tech-icon">
                <span className="material-symbols-outlined filled text-primary">{tech.icon}</span>
              </div>
              <span className="text-label-md">{tech.label}</span>
            </BentoCard>
          ))}
        </div>

        <div className="about__philosophy">
          {PHILOSOPHY.map((item) => (
            <BentoCard key={item.title} className="about__philosophy-card">
              <h3 className="about__philosophy-title">{item.title}</h3>
              <p className="text-body-md text-muted">{item.text}</p>
            </BentoCard>
          ))}
        </div>

        <BentoCard className="about__quote">
          <blockquote className="text-headline-lg about__quote-text">
            &ldquo;Engineering is not just how it works, but how it lasts.&rdquo;
          </blockquote>
          <p className="about__quote-label">Looking for a collaboration?</p>
          <button className="about__quote-btn" onClick={() => scrollTo('#contact')}>
            Start a Project
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </BentoCard>
      </div>
    </section>
  )
}

export default About
