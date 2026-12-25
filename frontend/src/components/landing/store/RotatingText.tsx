import { useEffect, useState } from 'react'
import { prefersInstantMotion } from '../../../utils/motionPreference'

const INTERVAL = 3200

/** 几句话轮流显示；读屏和「减少动态效果」时一次给全 */
export function RotatingText({ lines }: { lines: string[] }) {
  const [index, setIndex] = useState(0)
  const [still] = useState(prefersInstantMotion)
  const all = lines.join(' · ')
  const rotating = lines.length > 1 && !still

  useEffect(() => {
    if (!rotating) return
    const timer = setInterval(() => setIndex((current) => current + 1), INTERVAL)
    return () => clearInterval(timer)
  }, [rotating])

  if (!rotating) return <span className="lp-store-line">{all}</span>
  return (
    <>
      <span className="sr-only">{all}</span>
      <span key={index} className="lp-store-line lp-store-line--in" aria-hidden="true">
        {lines[index % lines.length]}
      </span>
    </>
  )
}
