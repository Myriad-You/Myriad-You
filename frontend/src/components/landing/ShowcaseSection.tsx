/**
 * 产品巡览 —— 七段真实录屏：上方一条胶囊标签切换，录屏是主角，说明在旁边
 *
 * 切换时三处用同一套时长与曲线（--lp-dur-*）：高亮滑到新标签、画面叠化、文字交替。
 * 七份说明叠在同一格里只显示一份，高度恒为最长的那份，切换不会顶动页面。
 *
 * 录屏来自主仓库 README（scripts/sync-showcase.mjs 同步），按语言与明暗挑选。
 */

import type { KeyboardEvent } from 'react'
import type { ShowcaseId } from '../../i18n/site/types'
import { useEffect, useState } from 'react'
import { SHOWCASE, showcaseMedia } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { useInView } from '../../hooks/useInView'
import { prefersInstantMotion } from '../../utils/motionPreference'
import { useThemeMode } from '../../utils/themeSubscriber'
import { useSlidingIndicator } from './hooks'
import { Reveal } from './Reveal'
import { LandingSection, SectionHeading } from './Section'
import { ShowcaseMedia } from './ShowcaseMedia'

export function ShowcaseSection() {
  const { t, locale } = useI18n()
  const dark = useThemeMode()
  const s = t.site.showcase
  const [active, setActive] = useState<ShowcaseId>('home')
  const { listRef, indicatorRef, itemRef, getItem } = useSlidingIndicator<ShowcaseId, HTMLDivElement>(active)

  const activeIndex = SHOWCASE.findIndex((entry) => entry.id === active)
  const entry = SHOWCASE[activeIndex]

  // 板块进入视口后，空闲时预取其余静帧：切换标签时舞台不留白
  const { ref: sectionRef, isVisible } = useInView<HTMLDivElement>({ once: true })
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

  /** 选中标签；标签条放不下时，把它滚到中间，露出两侧还有的选项 */
  const select = (id: ShowcaseId) => {
    setActive(id)
    const list = listRef.current
    const tab = getItem(id)
    if (!list || !tab) return
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: prefersInstantMotion() ? 'auto' : 'smooth',
    })
  }

  // 方向键在标签间移动，Home / End 跳到首尾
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
    select(id)
    getItem(id)?.focus({ preventScroll: true })
  }

  return (
    <LandingSection id="showcase">
      <SectionHeading id="showcase" heading={s} />

      <div ref={sectionRef}>
        <Reveal>
          <div
            ref={listRef}
            role="tablist"
            aria-label={s.tabsLabel}
            className="lp-tablist"
            onKeyDown={onTabKeyDown}
          >
            <span ref={indicatorRef} className="lp-indicator" aria-hidden="true" />
            {SHOWCASE.map((candidate) => {
              const Icon = candidate.icon
              const selected = candidate.id === active
              return (
                <button
                  key={candidate.id}
                  ref={itemRef(candidate.id)}
                  type="button"
                  role="tab"
                  id={`showcase-tab-${candidate.id}`}
                  aria-selected={selected}
                  aria-controls="showcase-panel"
                  tabIndex={selected ? 0 : -1}
                  className="lp-tab"
                  onClick={() => select(candidate.id)}
                >
                  <Icon aria-hidden="true" />
                  {s.items[candidate.id].title}
                </button>
              )
            })}
          </div>
        </Reveal>

        <Reveal delay={120} className="lp-stage">
          <div
            id="showcase-panel"
            role="tabpanel"
            aria-labelledby={`showcase-tab-${active}`}
            className="lp-stage__panel"
          >
            <ShowcaseMedia entry={entry} alt={s.items[active].alt} />
            <div className="lp-stage__side">
              <div className="lp-stage__captions">
                {SHOWCASE.map(({ id }) => (
                  <div
                    key={id}
                    className="lp-stage__caption"
                    data-active={id === active ? 'true' : undefined}
                    aria-hidden={id !== active}
                  >
                    <h3 className="lp-stage__title">{s.items[id].summary}</h3>
                    <ul className="lp-notes">
                      {s.items[id].points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="lp-footnote">{s.note}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </LandingSection>
  )
}
