import type { CSSProperties, ReactNode } from 'react'
import SpotlightCard from '@components/react-bits/SpotlightCard'
import { brand, useColorScheme } from './useColorScheme'

interface Props {
  children?: ReactNode
}

/**
 * Adds a brand-tinted spotlight that follows the cursor over a card.
 * The card keeps its own border, padding and background (the slotted markup);
 * this only contributes the light layer, so React Bits' own surface is cleared.
 * Hover-only, so it needs no reduced-motion fallback.
 */
export default function Spotlight({ children }: Props) {
  const scheme = useColorScheme()

  return (
    <SpotlightCard
      theme={scheme}
      spotlightColor={brand[scheme].primary}
      intensity={scheme === 'dark' ? 0.22 : 0.5}
      spotlightSize={320}
      borderGlow={0.8}
      flare={false}
      className="h-full !rounded-[var(--radius-l)] !p-0"
      style={
        {
          '--spotlight-card-surface': 'transparent',
          '--spotlight-card-border': 'transparent',
          '--spotlight-card-shadow': 'none',
        } as CSSProperties
      }
    >
      {children}
    </SpotlightCard>
  )
}
