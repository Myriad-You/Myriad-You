/**
 * 首屏标题四周的星芒，随机亮起
 *
 * 每颗亮一下、慢慢隐去，看不见的时候换个地方、大小和亮度再来；一轮的长短也各不相同。
 * 只落在标题的边上，并避开其他几颗，所以随机但不扎堆、不挡字。
 * 滚出视野就停；最低动效档与「减少动态效果」下静止不动。
 */

import type { AnimationEvent, CSSProperties } from 'react'
import { useRef, useState } from 'react'
import { useInView } from '../../hooks/useInView'

const COUNT = 14

/** 细长的四角星，四边向内收 */
const SHAPE = 'M0-50C.7-4 3-.7 32 0C3 .7 .7 4 0 50C-.7 4-3 .7-32 0C-3-.7-.7-4 0-50Z'

type Spot = readonly [x: number, y: number]

const between = (min: number, max: number) => min + Math.random() * (max - min)

/** 标题边上随机一处（%）：多数在上边，其余在下边和两侧 */
function randomSpot(): Spot {
  const side = Math.random()
  if (side < 0.54) return [between(1, 99), between(-13, 3)]
  if (side < 0.8) return [between(1, 99), between(92, 106)]
  return [side < 0.9 ? between(-3, -0.8) : between(100, 102), between(4, 90)]
}

/** 标题宽约是高的好几倍，算远近时把横向放大 */
const distance = (a: Spot, b: Spot) => Math.hypot((a[0] - b[0]) * 6, a[1] - b[1])

/** 随机挑几处，取离其他星芒最远的 */
function pickSpot(others: readonly Spot[]): Spot {
  const room = (spot: Spot) => Math.min(...others.map((other) => distance(spot, other)))
  return Array.from({ length: 5 }, randomSpot).reduce((best, spot) => (room(spot) > room(best) ? spot : best))
}

/** 位置、大小和亮度；小的多，大的少 */
function look([x, y]: Spot) {
  const size = 0.12 + 0.17 * Math.random() ** 2
  return {
    'left': `${x.toFixed(1)}%`,
    'top': `${y.toFixed(1)}%`,
    'font-size': `max(${size.toFixed(3)}em, ${(size * 3.8).toFixed(2)}rem)`,
    '--lp-star-peak': between(0.6, 1).toFixed(2),
  }
}

function scatter() {
  const spots: Spot[] = []
  const styles = Array.from({ length: COUNT }, () => {
    const spot = pickSpot(spots)
    spots.push(spot)
    const { 'font-size': fontSize, ...rest } = look(spot)
    return {
      ...rest,
      fontSize,
      '--lp-star-time': `${between(3.4, 7).toFixed(2)}s`,
      '--lp-star-delay': `${between(0.6, 4.6).toFixed(2)}s`,
    } as CSSProperties
  })
  return { spots, styles }
}

export function TitleStars() {
  const { ref, isVisible } = useInView<HTMLSpanElement>()
  const [initial] = useState(scatter)
  const spots = useRef(initial.spots)

  // 一轮结束时正好看不见，这时换地方；直接改样式，不触发重新渲染
  const relocate = (event: AnimationEvent<SVGSVGElement>, index: number) => {
    const spot = pickSpot(spots.current.filter((_, other) => other !== index))
    spots.current[index] = spot
    for (const [name, value] of Object.entries(look(spot))) {
      event.currentTarget.style.setProperty(name, value)
    }
  }

  return (
    <span ref={ref} className="lp-title-stars" data-live={isVisible || undefined} aria-hidden="true">
      {initial.styles.map((style, index) => (
        <svg
          key={index}
          viewBox="-50 -50 100 100"
          style={style}
          onAnimationIteration={(event) => relocate(event, index)}
        >
          <path d={SHAPE} />
        </svg>
      ))}
    </span>
  )
}
