import CountUp from '@components/react-bits/CountUp'
import { useReducedMotion } from './useReducedMotion'

interface Props {
  value: number
  decimals?: number
  suffix?: string
  className?: string
}

/** A number that counts up once when it scrolls into view. */
export default function Stat({ value, decimals = 0, suffix = '', className = '' }: Props) {
  const reduced = useReducedMotion()

  return (
    <span className={className}>
      {reduced ? (
        value.toFixed(decimals)
      ) : (
        <CountUp to={value} from={0} decimals={decimals} duration={1.6} trigger="view" />
      )}
      {suffix}
    </span>
  )
}
