import { useEffect, useRef } from 'react'

export function useAmbientBlobs() {
  const blob1Ref = useRef(null)
  const blob2Ref = useRef(null)

  useEffect(() => {
    const blobs = [blob1Ref.current, blob2Ref.current].filter(Boolean)
    if (blobs.length === 0) return

    const angles = [0, Math.PI]
    let animationId

    const animate = () => {
      blobs.forEach((blob, i) => {
        angles[i] += 0.005
        const x = Math.sin(angles[i]) * 100
        const y = Math.cos(angles[i]) * 100
        blob.style.transform = `translate(${x}px, ${y}px)`
      })
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationId)
  }, [])

  return { blob1Ref, blob2Ref }
}
