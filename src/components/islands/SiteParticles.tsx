import { useEffect, useState } from 'react'
import Particles from '@components/react-bits/Particles'
import { useReducedMotion } from './useReducedMotion'
import { brand, useColorScheme } from './useColorScheme'

/**
 * Site-wide background: a slow field of brand-colored particles linked by thin
 * lines, read as a network / data graph. Fixed behind every section; decorative only.
 */
export default function SiteParticles() {
  const reduced = useReducedMotion()
  const scheme = useColorScheme()
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 60rem)')
    const update = () => setCompact(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  const c = brand[scheme]

  return (
    <Particles
      particleCount={compact ? 80 : 180}
      particleSpread={11}
      speed={0.05}
      particleColors={[c.primary, c.secondary, c.soft]}
      particleBaseSize={140}
      sizeRandomness={0.8}
      glow={0.6}
      twinkle={0.25}
      connections
      connectionDistance={120}
      moveParticlesOnHover={!compact}
      particleHoverFactor={0.5}
      hoverEffect="parallax"
      clickBurst={false}
      opacity={scheme === 'dark' ? 0.7 : 0.55}
      lightMode={scheme === 'light'}
      paused={reduced}
    />
  )
}
