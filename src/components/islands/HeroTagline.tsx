import BlurText from '@components/react-bits/BlurText'
import { useReducedMotion } from './useReducedMotion'

interface Props {
  text: string
  className?: string
}

/**
 * Hero tagline animated with React Bits' BlurText.
 * Falls back to plain text when reduced motion is requested.
 */
export default function HeroTagline({ text, className = '' }: Props) {
  const reduced = useReducedMotion()

  if (reduced) return <p className={className}>{text}</p>

  return (
    <BlurText
      text={text}
      className={className}
      animateBy="words"
      direction="top"
      trigger="load"
      delay={35}
      stepDuration={0.3}
      blur={8}
      distance={20}
    />
  )
}
