/**
 * 安装部署器卡（2x2）—— 打开站内的官方部署器弹窗
 */

import { LuArrowRight, LuWrench } from '@lib/icons'
import { memo } from 'react'
import { useI18n } from '../../../contexts/I18nContext'
import { useAnimationLevel } from '../../../hooks/useAnimationLevel'
import { useWidgetSize } from '../../../hooks/useWidgetSize'
import { ClampText, FitText } from '../../widgets/shared/FitText'
import { GlowBackground } from '../../widgets/shared/GlowBackground'
import { WidgetShell } from '../../widgets/shared/WidgetShell'

interface DeployerWidgetProps {
  onOpen: () => void
}

export const DeployerWidget = memo(({ onOpen }: DeployerWidgetProps) => {
  const { containerRef, scale, fontScale } = useWidgetSize('2x2')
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
      <button
        type="button"
        onClick={onOpen}
        className="lp-widget-button"
        aria-haspopup="dialog"
        style={{
          display: 'flex',
          flexDirection: 'column',
          padding: `${12 * scale}px ${14 * scale}px`,
        }}
      >
        <LuWrench
          aria-hidden="true"
          className="shrink-0"
          style={{
            width: `${20 * fontScale}px`,
            height: `${20 * fontScale}px`,
            color: 'var(--lp-accent)',
            marginBottom: `${8 * scale}px`,
          }}
        />
        <FitText
          as="span"
          className="lp-widget-title block"
          max={15 * fontScale}
          min={11 * fontScale}
          maxLines={2}
        >
          {hero.deployerTitle}
        </FitText>
        <ClampText
          as="span"
          lines={2}
          className="lp-widget-caption"
          style={{ fontSize: `${10 * fontScale}px`, marginTop: `${4 * scale}px` }}
        >
          {hero.deployerSummary}
        </ClampText>
        <span
          className="mt-auto flex items-center justify-end font-bold uppercase tracking-wider"
          style={{
            gap: `${4 * scale}px`,
            fontSize: `${10 * fontScale}px`,
            color: 'var(--lp-ink-2)',
          }}
        >
          {hero.deployerAction}
          <LuArrowRight aria-hidden="true" style={{ width: `${12 * scale}px`, height: `${12 * scale}px` }} />
        </span>
      </button>
    </WidgetShell>
  )
})

DeployerWidget.displayName = 'DeployerWidget'
