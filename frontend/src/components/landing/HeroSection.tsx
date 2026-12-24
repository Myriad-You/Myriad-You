/**
 * 首屏：一句大标题、一个她
 *
 * 标题横贯上方，她居中，身后是两排缓缓流过的小组件，简介和按钮分列两侧。
 * 窄屏依次排成一列：标题、她、简介、按钮。
 */

import type { CSSProperties } from 'react'
import { LuArrowDown, SiGithub } from '@lib/icons'
import { useEffect, useState } from 'react'
import { projectLinks } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { HeroFigure } from './HeroFigure'
import { HeroWidgets } from './HeroWidgets'
import { handleAnchorClick } from './scroll'
import { TitleStars } from './TitleStars'

const order = (index: number) => ({ '--i': index }) as CSSProperties

export function HeroSection() {
  const { t } = useI18n()
  const [ready, setReady] = useState(false)
  const hero = t.site.hero

  // 先画一帧初始状态，再开始入场
  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section
      id="top"
      className="lp-hero"
      tabIndex={-1}
      aria-labelledby="hero-title"
      data-ready={ready ? 'true' : 'false'}
    >
      <div className="lp-container lp-hero__inner">
        <h1 id="hero-title" className="lp-hero__title lp-rise" style={order(0)}>
          <span className="sr-only">Myriad · </span>
          {hero.title}
          <TitleStars />
        </h1>

        <div className="lp-hero__stage lp-rise" style={order(1)}>
          <HeroWidgets />
          <HeroFigure label={hero.figureAlt} />
        </div>

        <p className="lp-hero__lead lp-rise" style={order(2)}>{hero.lead}</p>

        <div className="lp-hero__actions lp-rise" style={order(3)}>
          <a
            href="#deploy"
            className="lp-btn lp-btn--primary"
            onClick={(event) => handleAnchorClick(event, 'deploy')}
          >
            {hero.primaryCta}
            <LuArrowDown aria-hidden="true" />
          </a>
          <a
            href={projectLinks.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="lp-btn lp-btn--ghost"
          >
            <SiGithub aria-hidden="true" />
            {hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  )
}
