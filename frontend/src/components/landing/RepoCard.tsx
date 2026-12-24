/**
 * GitHub 卡片：星星在卡里缓缓升起，进入视野时 Star 数滚到当前值，指上去点亮星标
 *
 * 滚出视野就停；最低动效档与「减少动态效果」下没有星星，数字直接是终值。
 */

import type { CSSProperties } from 'react'
import { LuStar, SiGithub } from '@lib/icons'
import { useEffect, useRef, useState } from 'react'
import { projectLinks } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { useInView } from '../../hooks/useInView'
import { useGithubMeta } from '../../services/githubMeta'
import { prefersInstantMotion } from '../../utils/motionPreference'

/** 每颗星：在右侧空处里的横向位置 %、大小 rem、升完一趟的秒数、起始进度（0–1） */
const STARS = [
  [2, 0.5, 8.5, 0.12],
  [14, 0.875, 11, 0.78],
  [30, 0.625, 9, 0.4],
  [42, 1.25, 13, 0.58],
  [56, 0.5, 8, 0.92],
  [66, 0.875, 10.5, 0.25],
  [82, 0.625, 9.5, 0.66],
] as const

const COUNT_MS = 1400

/** 从当前显示的数滚到 target；active 之前停在原处 */
function useCountUp(target: number, active: boolean): number {
  const [value, setValue] = useState(() => (prefersInstantMotion() ? target : 0))
  const shown = useRef(value)

  useEffect(() => {
    if (!active || shown.current === target) return
    const from = shown.current
    const duration = prefersInstantMotion() ? 0 : COUNT_MS
    let start: number | null = null
    let frame = requestAnimationFrame(function step(now) {
      start ??= now
      const progress = duration ? Math.min((now - start) / duration, 1) : 1
      shown.current = Math.round(from + (target - from) * (1 - (1 - progress) ** 4))
      setValue(shown.current)
      if (progress < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [target, active])

  return value
}

export function RepoCard() {
  const { t, locale } = useI18n()
  const { stars, version } = useGithubMeta()
  const { ref, isVisible } = useInView<HTMLAnchorElement>({ threshold: 0.4 })
  const count = useCountUp(stars, isVisible)

  return (
    <a
      ref={ref}
      className="lp-dock__tile lp-dock__tile--repo"
      data-live={isVisible || undefined}
      href={projectLinks.repo}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="lp-repo-sky" aria-hidden="true">
        {STARS.map(([x, size, seconds, phase]) => (
          <span
            key={x}
            style={{
              'left': `${x}%`,
              'fontSize': `${size}rem`,
              '--lp-star-time': `${seconds}s`,
              '--lp-star-delay': `${-seconds * phase}s`,
            } as CSSProperties}
          >
            <LuStar />
          </span>
        ))}
      </span>
      <SiGithub aria-hidden="true" />
      <span className="lp-dock__body">
        <strong>{t.site.community.github.action}</strong>
        <span className="lp-dock__stars">
          <LuStar aria-hidden="true" />
          <span aria-hidden="true">{count.toLocaleString(locale)}</span>
          <span className="sr-only">{stars.toLocaleString(locale)}</span>
        </span>
        <span>{`${version} · AGPL-3.0`}</span>
      </span>
    </a>
  )
}
