import LogoLoop, { type LogoItem } from '@components/react-bits/LogoLoop'
import { useReducedMotion } from './useReducedMotion'

export interface TechLogo {
  title: string
  /** Inline <svg> markup (Simple Icons, `fill="currentColor"`), built at compile time. */
  svg: string
}

interface Props {
  logos: TechLogo[]
  label: string
}

const Glyph = ({ svg }: { svg: string }) => (
  <span className="block h-full [&>svg]:h-full [&>svg]:w-auto" dangerouslySetInnerHTML={{ __html: svg }} />
)

/** Seamless, slow marquee of tech logos; pauses on hover, static with reduced motion. */
export default function TechLoop({ logos, label }: Props) {
  const reduced = useReducedMotion()

  if (reduced) {
    return (
      <ul aria-label={label} className="m-0 flex list-none flex-wrap justify-center gap-8 p-0">
        {logos.map((logo) => (
          <li key={logo.title} title={logo.title} className="h-7">
            <span className="sr-only">{logo.title}</span>
            <span aria-hidden="true" className="block h-full">
              <Glyph svg={logo.svg} />
            </span>
          </li>
        ))}
      </ul>
    )
  }

  const items: LogoItem[] = logos.map((logo) => ({
    node: <Glyph svg={logo.svg} />,
    title: logo.title,
    ariaLabel: logo.title,
  }))

  return (
    <LogoLoop
      logos={items}
      speed={40}
      logoHeight={28}
      gap={56}
      pauseOnHover
      fadeOut
      scaleOnHover
      labels="hover"
      ariaLabel={label}
    />
  )
}
