import RotatingText from '@components/react-bits/RotatingText'
import { useReducedMotion } from './useReducedMotion'

interface Props {
  items: string[]
  className?: string
}

/**
 * Cycles through the focus areas one at a time. Screen readers get the full
 * list once; with reduced motion the list is shown as plain text.
 */
export default function HeroRole({ items, className = '' }: Props) {
  const reduced = useReducedMotion()

  if (reduced) return <span className={className}>{items.join(' · ')}</span>

  return (
    <span className={className}>
      <span className="sr-only">{items.join(', ')}</span>
      <span aria-hidden="true" className="inline-flex items-baseline gap-[0.4em]">
        <span>›</span>
        <RotatingText
          texts={items}
          effect="slide"
          direction="up"
          rotationInterval={2600}
          staggerDuration={0.012}
          staggerFrom="first"
          pauseOnHover={false}
          mainClassName="overflow-hidden"
        />
      </span>
    </span>
  )
}
