import type { ReactNode } from 'react'
import Magnet from '@components/react-bits/Magnet'
import { useReducedMotion } from './useReducedMotion'

interface Props {
  children?: ReactNode
}

/** Lets a call-to-action drift a few pixels toward the cursor. */
export default function MagnetWrap({ children }: Props) {
  const reduced = useReducedMotion()

  return (
    <Magnet padding={50} magnetStrength={4} maxOffset={8} disabled={reduced}>
      {children}
    </Magnet>
  )
}
