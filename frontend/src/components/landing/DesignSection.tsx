/**
 * 界面 —— 左边挑质感，右边的壁纸大图当场变样
 *
 * 质感按钮写 html[data-surface]（见 useSurface），整页所有 .glass 卡片随 switchAppearance 一起叠化。
 */

import type { CSSProperties, KeyboardEvent } from 'react'
import type { Surface } from '../../hooks/useSurface'
import { useMemo } from 'react'
import { useI18n } from '../../contexts/I18nContext'
import { useInView } from '../../hooks/useInView'
import { setSurface, SURFACES, useSurface } from '../../hooks/useSurface'
import { switchAppearance } from '../../utils/appearanceTransition'
import { getGreeting } from '../../utils/greeting'
import { PALETTE_KEYS, readThemeColor } from '../../utils/palette'
import { useThemeMode } from '../../utils/themeSubscriber'
import { useSlidingIndicator } from './hooks'
import { Reveal } from './Reveal'
import { LandingSection, SectionHeading } from './Section'

export function DesignSection() {
  const { t, locale } = useI18n()
  const d = t.site.design
  const surface = useSurface()
  const dark = useThemeMode()
  const { listRef, indicatorRef, itemRef, getItem } = useSlidingIndicator<Surface, HTMLDivElement>(surface)
  // 壁纸快滚到时才下载，不和首屏抢带宽
  const { ref, isVisible: isNear } = useInView<HTMLDivElement>({ once: true, rootMargin: '900px 0px' })

  const palette = useMemo(() => PALETTE_KEYS.map((key) => ({ key, color: readThemeColor(key) })), [])
  const greeting = useMemo(() => getGreeting(t.greeting), [t.greeting])
  const dateText = useMemo(
    () => new Date().toLocaleDateString(locale, { month: 'long', day: 'numeric', weekday: 'long' }),
    [locale],
  )

  const select = (id: Surface) => {
    if (id !== surface) switchAppearance(() => setSurface(id))
  }

  // 单选组：方向键切换并立即生效（与原生 radio 一致）
  const onRadioKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = SURFACES.indexOf(surface)
    let next: number | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (index + 1) % SURFACES.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (index - 1 + SURFACES.length) % SURFACES.length
    }
    if (next === null) return
    event.preventDefault()
    const id = SURFACES[next]
    select(id)
    getItem(id)?.focus({ preventScroll: true })
  }

  return (
    <LandingSection id="design">
      <SectionHeading id="design" heading={d} />

      <div
        ref={ref}
        className="lp-design"
        style={isNear ? { '--lp-wallpaper': 'url(/wallpaper-preview.webp)' } as CSSProperties : undefined}
      >
        <Reveal className="lp-design__side">
          <div>
            <div className="lp-control-label" id="design-surface-label">
              {d.surfaceLabel}
              <small>{surface === 'liquid' ? d.liquidNote : d.surfaceHint}</small>
            </div>
            <div
              ref={listRef}
              role="radiogroup"
              aria-labelledby="design-surface-label"
              className="lp-surfaces"
              onKeyDown={onRadioKeyDown}
            >
              <span ref={indicatorRef} className="lp-indicator" aria-hidden="true" />
              {SURFACES.map((id) => {
                const checked = id === surface
                return (
                  <button
                    key={id}
                    ref={itemRef(id)}
                    type="button"
                    role="radio"
                    aria-checked={checked}
                    tabIndex={checked ? 0 : -1}
                    className="lp-surface"
                    onClick={() => select(id)}
                  >
                    <span className="lp-surface__swatch" aria-hidden="true">
                      <span className={`surface-swatch--${id}`} />
                    </span>
                    {t.surfaces[id]}
                  </button>
                )
              })}
            </div>
          </div>

          <ul className="lp-notes">
            {d.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Reveal>

        {/* 质感预览：壁纸上的三张玻璃卡，随左边的选择实时变化 */}
        <Reveal delay={120} className="lp-design__stage">
          <figure className="lp-preview" aria-label={d.previewLabel}>
            <div className="lp-preview__stack">
              <div className="lp-preview__card glass">
                <p className="lp-preview__label">{dateText}</p>
                <p className="lp-preview__value">{greeting}</p>
              </div>
              <div className="lp-preview__card glass">
                <p className="lp-preview__label">{d.surfaceLabel}</p>
                <p className="lp-preview__value">{t.surfaces[surface]}</p>
              </div>
              <div className="lp-preview__card lp-preview__card--full glass">
                <p className="lp-preview__label">{d.paletteLabel}</p>
                <ul className="lp-palette">
                  {palette.map(({ key, color }) => (
                    <li key={key} style={{ '--lp-swatch': color } as CSSProperties}>
                      {d.palette[key]}
                      <span className="lp-palette__hex">{color}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <figcaption className="sr-only">
              {d.previewLabel}: {t.surfaces[surface]} · {dark ? t.preferences.dark : t.preferences.light}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </LandingSection>
  )
}
