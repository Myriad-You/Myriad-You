/**
 * 发布卡（2x2）—— 主仓库的最新正式版本，点击打开发布说明
 * 版本号来自 GitHub（经边缘缓存），取不到时显示已知正式版本且不称「最新」。
 */

import { FaRocket } from '@lib/icons'
import { memo, useMemo } from 'react'
import { useI18n } from '../../../contexts/I18nContext'
import { useAnimationLevel } from '../../../hooks/useAnimationLevel'
import { useWidgetSize } from '../../../hooks/useWidgetSize'
import { useGithubMeta } from '../../../services/githubMeta'
import { FitText } from '../../widgets/shared/FitText'
import { GlowBackground } from '../../widgets/shared/GlowBackground'
import { WidgetShell } from '../../widgets/shared/WidgetShell'

export const ReleaseWidget = memo(() => {
  const { containerRef, scale, fontScale } = useWidgetSize('2x2')
  const anim = useAnimationLevel()
  const { t, locale } = useI18n()
  const meta = useGithubMeta()
  const hero = t.site.hero

  const date = useMemo(() => {
    if (!meta.publishedAt) return null
    const parsed = new Date(meta.publishedAt)
    return Number.isNaN(parsed.getTime())
      ? null
      : parsed.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' })
  }, [meta.publishedAt, locale])

  const label = meta.live ? hero.releaseLatestLabel : hero.releaseKnownLabel

  return (
    <WidgetShell
      containerRef={containerRef}
      scale={scale}
      padding={0}
      background={
        <GlowBackground
          color="var(--color-primary)"
          animLevel={anim.level}
          shouldAnimate={anim.loop}
          variant="single"
          size="md"
        />
      }
    >
      <a
        href={meta.releaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="lp-widget-button"
        aria-label={`${label} ${meta.version}${date ? ` · ${date}` : ''}`}
        style={{
          display: 'flex',
          flexDirection: 'column',
          padding: `${12 * scale}px ${14 * scale}px`,
        }}
      >
        <FaRocket
          aria-hidden="true"
          className="shrink-0 drop-shadow-sm"
          style={{
            width: `${20 * fontScale}px`,
            height: `${20 * fontScale}px`,
            color: 'var(--lp-accent)',
            marginBottom: `${6 * scale}px`,
          }}
        />
        <FitText
          as="span"
          className="lp-widget-title block"
          max={34 * fontScale}
          min={16 * fontScale}
          style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}
        >
          {meta.version}
        </FitText>
        <span className="mt-auto min-w-0">
          <FitText
            as="span"
            className="block font-bold"
            max={12 * fontScale}
            min={10 * fontScale}
            style={{ color: 'var(--lp-ink)' }}
          >
            {label}
          </FitText>
          {date && (
            <FitText
              as="span"
              className="lp-widget-caption block"
              max={10 * fontScale}
              min={9 * fontScale}
            >
              {date}
            </FitText>
          )}
        </span>
      </a>
    </WidgetShell>
  )
})

ReleaseWidget.displayName = 'ReleaseWidget'
