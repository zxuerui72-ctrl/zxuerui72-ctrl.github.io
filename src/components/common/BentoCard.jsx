import React from 'react'
import { useSpotlight } from '../../hooks/useSpotlight'

function BentoCard({ children, className = '', ...props }) {
  const ref = useSpotlight()

  return (
    <div ref={ref} className={`bento-card ${className}`} {...props}>
      <div className="bento-card__spotlight" aria-hidden="true" />
      <div className="bento-card__content">{children}</div>
    </div>
  )
}

export default BentoCard
