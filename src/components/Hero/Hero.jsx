import React from 'react'
import MagicRings from '../Magi_Rings'
import './Hero.css'

function Hero() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero">
      <div className="container hero__layout">
      <div className="hero__inner">
        <div className="badge">
          <span className="badge-dot" />
          <span className="badge-text">Available for new opportunities</span>
        </div>

        <h1 className="text-headline-xl hero__title">
          HI <span className="text-primary hero__name">zhangxuerui</span>
        </h1>

        <p className="text-body-lg text-muted hero__subtitle">
          Architecting digital experiences through precision engineering and cinematic design.
          I bridge the gap between complex technical systems and human-centric interfaces.
        </p>

        <div className="hero__actions">
          <button className="btn-primary btn-shine" onClick={() => scrollTo('#works')}>
            View My Works
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
          <button className="btn-secondary" onClick={() => scrollTo('#about')}>
            Read Story
          </button>
        </div>
      </div>

      <div className="hero__rings">
        <MagicRings
          color="#A855F7"
          colorTwo="#6366F1"
          ringCount={6}
          speed={1}
          attenuation={10}
          lineThickness={2}
          baseRadius={0.35}
          radiusStep={0.1}
          scaleRate={0.1}
          opacity={1}
          blur={0}
          noiseAmount={0.1}
          rotation={0}
          ringGap={1.5}
          fadeIn={0.7}
          fadeOut={0.5}
          followMouse={false}
          mouseInfluence={0.2}
          hoverScale={1.2}
          parallax={0.05}
          clickBurst={false}
        />
      </div>
      </div>
    </section>
  )
}

export default Hero
