/**
 * 平台卡（4x2）—— 11 个平台的品牌图标，点击滚动到「平台」板块
 * 样式取自主页的社交图标小组件：白底小方块 + 品牌色图标
 */

import type { CSSProperties } from 'react'
import { memo } from 'react'
import { PLATFORMS } from '../../../content/landing'
import { useI18n } from '../../../contexts/I18nContext'
import { useAnimationLevel } from '../../../hooks/useAnimationLevel'
import { useWidgetSize } from '../../../hooks/useWidgetSize'
import { GlowBackground } from '../../widgets/shared/GlowBackground'
import { WidgetShell } from '../../widgets/shared/WidgetShell'
import { handleAnchorClick } from '../scroll'

export const PlatformsWidget = memo(() => {
  const { containerRef, scale, fontScale } = useWidgetSize('4x2')
  const anim = useAnimationLevel()
  const { t } = useI18n()
  const hero = t.site.hero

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
          variant="single-left"
          size="md"
        />
      }
    >
      <a
        href="#platforms"
        className="lp-widget-button"
        onClick={(event) => handleAnchorClick(event, 'platforms')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: `${8 * scale}px`,
          padding: `${11 * scale}px ${12 * scale}px`,
        }}
      >
        <span className="flex items-baseline justify-between gap-2 min-w-0">
          <span
            className="lp-widget-title shrink-0 whitespace-nowrap"
            style={{ fontSize: `${15 * fontScale}px` }}
          >
            {hero.platformsTitle}
          </span>
          <span
            className="lp-widget-caption min-w-0 truncate text-right"
            style={{ fontSize: `${10 * fontScale}px` }}
          >
            {hero.platformsCaption}
          </span>
        </span>
        <span
          className="lp-platform-icons"
          style={{ flex: 1, minHeight: 0, gridTemplateRows: 'repeat(2, minmax(0, 1fr))' }}
          aria-hidden="true"
        >
          {PLATFORMS.map((platform) => {
            const Icon = platform.icon
            return (
              <span
                key={platform.id}
                className="lp-platform-icon"
                title={t.site.platforms.items[platform.id].name}
                style={
                  {
                    '--lp-brand': platform.color,
                    '--lp-brand-dark': platform.darkColor,
                  } as CSSProperties
                }
              >
                <Icon />
              </span>
            )
          })}
        </span>
      </a>
    </WidgetShell>
  )
})

PlatformsWidget.displayName = 'PlatformsWidget'
