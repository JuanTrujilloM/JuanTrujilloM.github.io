import type { ReactNode } from 'react'
import AnimatedContent from '@components/react-bits/AnimatedContent'
import { useReducedMotion } from './useReducedMotion'

interface Props {
  children?: ReactNode
  /** 'vertical' lifts the content in; 'horizontal' slides it in from the right. */
  direction?: 'vertical' | 'horizontal'
  distance?: number
  /** Comes in from the opposite side (left, or from above). */
  reverse?: boolean
}

/** Fades and moves content in once, as it scrolls into view. */
export default function Reveal({ children, direction = 'vertical', distance = 32, reverse = false }: Props) {
  const reduced = useReducedMotion()

  if (reduced) return <div>{children}</div>

  return (
    <AnimatedContent
      direction={direction}
      distance={distance}
      reverse={reverse}
      duration={0.8}
      ease="power3.out"
      threshold={0.12}
      once
    >
      {children}
    </AnimatedContent>
  )
}
