import React from 'react'
import BentoCard from '../common/BentoCard'
import './Projects.css'

function Projects() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="works" className="projects">
      <div className="container">
        <div className="projects__grid">
          {/* Main Feature Project */}
          <BentoCard className="projects__card projects__card--featured">
            <div className="projects__visual">
              <div className="gradient-placeholder">
                <div className="gradient-placeholder__grid" />
              </div>
              <div className="gradient-placeholder__overlay" />
            </div>
            <div className="projects__card-body">
              <div className="projects__tags">
                <span className="tag-accent">Project 01</span>
                <span className="tag">3D Interaction</span>
              </div>
              <h3 className="text-headline-md">Interactive Visuals</h3>
              <p className="text-body-md text-muted">
                An exploration into generative 3D landscapes driven by real-time spatial data.
              </p>
            </div>
          </BentoCard>

          {/* About Snippet */}
          <BentoCard className="projects__card projects__card--about">
            <div className="projects__about-icon">
              <span className="material-symbols-outlined text-primary">person</span>
            </div>
            <h3 className="text-headline-md">About Me</h3>
            <p className="text-body-md text-muted projects__about-text">
              With over 6 years of experience in creative technology, I specialize in building
              systems that are as performant as they are beautiful. My philosophy is rooted in
              technical minimalism—removing the noise to find the core experience.
            </p>
            <div className="projects__skill-tags">
              <span className="tag">React</span>
              <span className="tag">WebGL</span>
              <span className="tag">Tailwind</span>
            </div>
          </BentoCard>

          {/* WeChat */}
          <BentoCard className="projects__card projects__card--small">
            <span className="material-symbols-outlined text-muted projects__icon">chat_bubble</span>
            <div>
              <p className="projects__label">WeChat</p>
              <p className="text-body-md projects__value">zhangxr_design</p>
            </div>
          </BentoCard>

          {/* Phone */}
          <BentoCard className="projects__card projects__card--small">
            <span className="material-symbols-outlined text-muted projects__icon">call</span>
            <div>
              <p className="projects__label">Phone</p>
              <p className="text-body-md projects__value">+86 138-xxxx-xxxx</p>
            </div>
          </BentoCard>

          {/* Connect */}
          <BentoCard className="projects__card projects__card--connect">
            <div>
              <h4 className="projects__connect-title">Let&apos;s Connect</h4>
              <p className="text-body-md text-muted">Available for collaborations starting Q3 2024.</p>
            </div>
            <button
              className="projects__send-btn"
              aria-label="Contact me"
              onClick={() => scrollTo('#contact')}
            >
              <span className="material-symbols-outlined">send</span>
            </button>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}

export default Projects
