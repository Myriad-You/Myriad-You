/**
 * 产品巡览 —— 七段真实录屏，左侧功能列表（小屏为横向胶囊）切换，右侧舞台播放
 * 录屏来自主仓库 README（scripts/sync-showcase.mjs 同步），按语言与明暗挑选。
 */

import type { KeyboardEvent } from 'react'
import type { ShowcaseId } from '../../i18n/site/types'
import { useEffect, useRef, useState } from 'react'
import { SHOWCASE, showcaseMedia } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { useInView } from '../../hooks/animation'
import { useThemeMode } from '../../utils/themeSubscriber'
import { Reveal } from './Reveal'
import { LandingSection, SectionHeading } from './Section'
import { ShowcaseMedia } from './ShowcaseMedia'

export function ShowcaseSection() {
  const { t, locale } = useI18n()
  const dark = useThemeMode()
  const s = t.site.showcase
  const [active, setActive] = useState<ShowcaseId>('home')
  const tabRefs = useRef(new Map<ShowcaseId, HTMLButtonElement>())

  const activeIndex = SHOWCASE.findIndex((entry) => entry.id === active)
  const entry = SHOWCASE[activeIndex]
  const item = s.items[active]

  // 板块进入视口后，空闲时预取其余静帧：切换标签时舞台不留白
  const { ref: sectionRef, isVisible } = useInView<HTMLDivElement>({
    once: true,
    rootMargin: '400px 0px',
  })
  useEffect(() => {
    if (!isVisible) return
    const preload = () => {
      for (const candidate of SHOWCASE) {
        const image = new Image()
        image.decoding = 'async'
        image.src = showcaseMedia(candidate, locale, dark).still
      }
    }
    // Safari 尚无 requestIdleCallback
    if (typeof window.requestIdleCallback === 'function') {
      const handle = window.requestIdleCallback(preload, { timeout: 2000 })
      return () => window.cancelIdleCallback(handle)
    }
    const timer = window.setTimeout(preload, 600)
    return () => window.clearTimeout(timer)
  }, [isVisible, locale, dark])

  // 方向键在标签间移动（横竖两种排布都支持），Home / End 跳到首尾
  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = SHOWCASE.length - 1
    let next: number | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = activeIndex === last ? 0 : activeIndex + 1
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = activeIndex === 0 ? last : activeIndex - 1
    } else if (event.key === 'Home') {
      next = 0
    } else if (event.key === 'End') {
      next = last
    }
    if (next === null) return
    event.preventDefault()
    const id = SHOWCASE[next].id
    setActive(id)
    const tab = tabRefs.current.get(id)
    tab?.focus()
    tab?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  return (
    <LandingSection id="showcase">
      <SectionHeading id="showcase" heading={s} />

      <div ref={sectionRef} className="lp-tour">
        <Reveal>
          <div
            role="tablist"
            aria-label={s.tabsLabel}
            className="lp-tablist"
            onKeyDown={onTabKeyDown}
          >
            {SHOWCASE.map((candidate) => {
              const Icon = candidate.icon
              const selected = candidate.id === active
              const copy = s.items[candidate.id]
              return (
                <button
                  key={candidate.id}
                  ref={(node) => {
                    if (node) tabRefs.current.set(candidate.id, node)
                    else tabRefs.current.delete(candidate.id)
                  }}
                  type="button"
                  role="tab"
                  id={`showcase-tab-${candidate.id}`}
                  aria-selected={selected}
                  aria-controls="showcase-panel"
                  tabIndex={selected ? 0 : -1}
                  className="lp-tab"
                  onClick={() => setActive(candidate.id)}
                >
                  <span className="lp-icon-tile" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="lp-tab__text">
                    <span className="lp-tab__title">{copy.title}</span>
                    <span className="lp-tab__summary">{copy.summary}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div
            id="showcase-panel"
            role="tabpanel"
            aria-labelledby={`showcase-tab-${active}`}
            className="lp-stage glass"
          >
            <ShowcaseMedia
              key={`${active}-${locale}-${dark ? 'dark' : 'light'}`}
              entry={entry}
              alt={item.alt}
            />
            <div className="lp-stage__caption">
              <div>
                <h3 className="lp-stage__title">{item.title}</h3>
                <p className="lp-stage__summary">{item.summary}</p>
              </div>
              <ul className="lp-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>

      <p className="lp-footnote">{s.note}</p>
    </LandingSection>
  )
}
