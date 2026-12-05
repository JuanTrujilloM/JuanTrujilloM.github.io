import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  /** id of the timeline wrapper. It must contain `.timeline-rail > .timeline-fill` and `.timeline-marker`s. */
  target: string
}

/**
 * Draws the timeline's rail as the visitor scrolls: the fill grows from the
 * first marker to the last, and each marker lights up (`.is-active`) once the
 * fill reaches it. Renders nothing; it only drives the server-rendered markup.
 * With reduced motion the rail is shown full and every marker lit.
 */
export default function TimelineProgress({ target }: Props) {
  const reduced = useReducedMotion()

  useEffect(() => {
    const list = document.getElementById(target)
    const rail = list?.querySelector<HTMLElement>('.timeline-rail')
    const fill = rail?.querySelector<HTMLElement>('.timeline-fill')
    const markers = Array.from(list?.querySelectorAll<HTMLElement>('.timeline-marker') ?? [])
    if (!list || !rail || !fill || markers.length === 0) return undefined

    let offsets: number[] = []

    // Stretch the rail from the center of the first marker to the center of the last.
    const layout = () => {
      const box = list.getBoundingClientRect()
      const centers = markers.map((m) => {
        const r = m.getBoundingClientRect()
        return r.top + r.height / 2 - box.top
      })
      const top = centers[0]
      const height = Math.max(0, centers[centers.length - 1] - top)
      rail.style.top = `${top}px`
      rail.style.height = `${height}px`
      offsets = centers.map((c) => (height ? (c - top) / height : 0))
    }

    const paint = (progress: number) => {
      fill.style.transform = `scaleY(${progress})`
      markers.forEach((m, i) => m.classList.toggle('is-active', progress > 0 && progress >= offsets[i] - 0.001))
    }

    layout()

    if (reduced) {
      paint(1)
      const onResize = () => layout()
      window.addEventListener('resize', onResize)
      return () => window.removeEventListener('resize', onResize)
    }

    paint(0)
    // The fill's tip follows a line at 65% of the viewport height.
    const trigger = ScrollTrigger.create({
      trigger: rail,
      start: 'top 65%',
      end: 'bottom 65%',
      scrub: 0.4,
      onUpdate: (self) => paint(self.progress),
      onRefreshInit: layout,
    })

    // Cards change height as they wrap or reveal; keep the rail in step.
    const observer = new ResizeObserver(() => ScrollTrigger.refresh())
    observer.observe(list)

    return () => {
      observer.disconnect()
      trigger.kill()
    }
  }, [target, reduced])

  return null
}
