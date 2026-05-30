import React from 'react'
import { useAmbientBlobs } from '../../hooks/useAmbientBlobs'
import { useCustomCursor } from '../../hooks/useCustomCursor'

function BackgroundEffects() {
  const { blob1Ref, blob2Ref } = useAmbientBlobs()
  const { position, isHovering } = useCustomCursor()

  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <div ref={blob1Ref} className="light-blob light-blob--top-left" aria-hidden="true" />
      <div ref={blob2Ref} className="light-blob light-blob--bottom-right" aria-hidden="true" />
      <div
        className="cursor-dot hidden-mobile"
        style={{ left: position.x, top: position.y }}
        aria-hidden="true"
      />
      <div
        className={`cursor-ring hidden-mobile ${isHovering ? 'cursor-ring--hover' : ''}`}
        style={{ left: position.x, top: position.y }}
        aria-hidden="true"
      />
    </>
  )
}

export default BackgroundEffects
