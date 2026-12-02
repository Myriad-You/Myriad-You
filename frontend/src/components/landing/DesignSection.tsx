/**
 * 界面 —— 质感切换 + 壁纸配色
 *
 * 质感按钮直接调用主题引擎（useWidgetTheme → html[data-surface]），
 * 整页所有 .glass 卡片当场换质感；配色读取壁纸取色写入的 --color-*，壁纸色变化时自动刷新。
 */

import type { CSSProperties, KeyboardEvent } from 'react'
import type { WidgetSurface } from '../../hooks/useWidgetTheme'
import { useMemo, useRef } from 'react'
import { useI18n } from '../../contexts/I18nContext'
import { SURFACE_OPTIONS, useWidgetTheme } from '../../hooks/useWidgetTheme'
import { usePrimaryColor } from '../../utils/colorSubscriber'
import { getGreeting } from '../../utils/dynamicContent'
import { useThemeMode } from '../../utils/themeSubscriber'
import { Reveal } from './Reveal'
import { LandingSection, SectionHeading } from './Section'

const PALETTE_KEYS = ['primary', 'secondary', 'accent', 'light', 'dark'] as const

type PaletteKey = (typeof PALETTE_KEYS)[number]

function readPalette(): Record<PaletteKey, string> {
  const styles = getComputedStyle(document.documentElement)
  const read = (key: PaletteKey) =>
    styles.getPropertyValue(`--color-${key}`).trim() || '#94a3b8'
  return {
    primary: read('primary'),
    secondary: read('secondary'),
    accent: read('accent'),
    light: read('light'),
    dark: read('dark'),
  }
}

export function DesignSection() {
  const { t, locale } = useI18n()
  const d = t.site.design
  const { surface, setSurface } = useWidgetTheme()
  const primary = usePrimaryColor()
  const dark = useThemeMode()
  const optionRefs = useRef(new Map<WidgetSurface, HTMLButtonElement>())

  // primary 作为壁纸取色的指纹：它变了就重读五个色
  const palette = useMemo(() => {
    void primary
    return readPalette()
  }, [primary])

  const greeting = useMemo(
    () => getGreeting(undefined, t.greeting, locale).text,
    [t.greeting, locale],
  )
  const dateText = useMemo(
    () => new Date().toLocaleDateString(locale, { month: 'long', day: 'numeric', weekday: 'long' }),
    [locale],
  )

  const surfaceName = (nameKey: string) =>
    t.titleStyle[nameKey as keyof typeof t.titleStyle] as string
  const currentOption =
    SURFACE_OPTIONS.find((option) => option.id === surface) ?? SURFACE_OPTIONS[0]

  // 单选组：方向键切换并立即生效（与原生 radio 一致）
  const onRadioKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = SURFACE_OPTIONS.findIndex((option) => option.id === surface)
    let next: number | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (index + 1) % SURFACE_OPTIONS.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (index - 1 + SURFACE_OPTIONS.length) % SURFACE_OPTIONS.length
    }
    if (next === null) return
    event.preventDefault()
    const id = SURFACE_OPTIONS[next].id
    setSurface(id)
    optionRefs.current.get(id)?.focus()
  }

  return (
    <LandingSection id="design">
      <div
        className="lp-design"
        style={{ '--lp-wallpaper': 'url(/wallpaper.webp)' } as CSSProperties}
      >
        <div>
          <SectionHeading id="design" heading={d} />

          <Reveal>
            <div className="lp-control-group">
              <div className="lp-control-label" id="design-surface-label">
                {d.surfaceLabel}
                <small>{surface === 'liquid' ? d.liquidNote : d.surfaceHint}</small>
              </div>
              <div
                role="radiogroup"
                aria-labelledby="design-surface-label"
                className="lp-surfaces"
                onKeyDown={onRadioKeyDown}
              >
                {SURFACE_OPTIONS.map((option) => {
                  const checked = option.id === surface
                  return (
                    <button
                      key={option.id}
                      ref={(node) => {
                        if (node) optionRefs.current.set(option.id, node)
                        else optionRefs.current.delete(option.id)
                      }}
                      type="button"
                      role="radio"
                      aria-checked={checked}
                      tabIndex={checked ? 0 : -1}
                      className="lp-surface"
                      onClick={() => setSurface(option.id)}
                    >
                      <span className="lp-surface__swatch" aria-hidden="true">
                        <span className={option.className} />
                      </span>
                      {surfaceName(option.nameKey)}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="lp-control-group">
              <div className="lp-control-label">{d.paletteLabel}</div>
              <ul className="lp-palette">
                {PALETTE_KEYS.map((key) => (
                  <li
                    key={key}
                    className="lp-palette__item"
                    style={{ '--lp-swatch': palette[key] } as CSSProperties}
                  >
                    <span className="lp-palette__dot" aria-hidden="true" />
                    <span>
                      {d.palette[key]}
                      <span className="lp-palette__hex block">{palette[key]}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="lp-points lp-control-group">
              {d.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* 质感预览：一小块壁纸上的三张玻璃卡，随上面的选择实时变化 */}
        <Reveal delay={120}>
          <figure className="lp-preview" aria-label={d.previewLabel}>
            <div className="lp-preview__stack">
              <div className="lp-preview__card lp-preview__card--wide glass">
                <p className="lp-preview__label">{dateText}</p>
                <p className="lp-preview__value">{greeting}</p>
              </div>
              <div className="lp-preview__card lp-preview__card--wide glass">
                <p className="lp-preview__label">{d.surfaceLabel}</p>
                <p className="lp-preview__value">{surfaceName(currentOption.nameKey)}</p>
              </div>
              <div className="lp-preview__card lp-preview__card--full glass">
                <p className="lp-preview__label">{d.paletteLabel}</p>
                <div className="lp-preview__swatches" aria-hidden="true">
                  {PALETTE_KEYS.map((key) => (
                    <span key={key} style={{ background: palette[key] }} />
                  ))}
                </div>
              </div>
            </div>
            <figcaption className="sr-only">
              {d.previewLabel}: {surfaceName(currentOption.nameKey)} · {dark ? t.controlPanel.dark : t.controlPanel.light}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </LandingSection>
  )
}
