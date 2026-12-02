/**
 * 角色卡（4x2）—— 站点角色 Arael 的立绘 + 逐字出现的对话气泡
 *
 * 台词只是官网的装饰文案（见 i18n hero.persona.lines），不是模型生成的回复。
 * 逐字打出只在可见且动效档允许时进行；最低动效档直接显示第一句。
 */

import { memo, useEffect, useMemo, useRef, useState } from 'react'
import { getHomeConfig } from '../../../content/site'
import { useI18n } from '../../../contexts/I18nContext'
import { useHomeVisibilityInterval, useInView } from '../../../hooks/animation'
import { useAnimationLevel } from '../../../hooks/useAnimationLevel'
import { useWidgetSize } from '../../../hooks/useWidgetSize'
import { GlowBackground } from '../../widgets/shared/GlowBackground'
import { WidgetShell } from '../../widgets/shared/WidgetShell'

/** 每个字的间隔与整句停留的拍数（拍 = TICK_MS） */
const TICK_MS = 55
const HOLD_TICKS = 64

export const PersonaWidget = memo(() => {
  const { containerRef, scale, fontScale } = useWidgetSize('4x2')
  const anim = useAnimationLevel()
  const { t } = useI18n()
  const persona = t.site.hero.persona
  const portrait = getHomeConfig(t).portrait
  const { ref: viewRef, isVisible } = useInView<HTMLDivElement>({ threshold: 0.2 })

  const typing = anim.loop
  const lines = useMemo(() => persona.lines.map((line) => Array.from(line)), [persona.lines])
  const [lineIndex, setLineIndex] = useState(0)
  const [typed, setTyped] = useState(0)
  const holdRef = useRef(0)

  // 切换语言或动效档时从第一句重新开始
  useEffect(() => {
    setLineIndex(0)
    setTyped(0)
    holdRef.current = 0
  }, [lines, typing])

  const chars = lines[lineIndex % lines.length] ?? []

  useHomeVisibilityInterval(
    () => {
      if (typed < chars.length) {
        setTyped((count) => count + 1)
        return
      }
      holdRef.current += 1
      if (holdRef.current >= HOLD_TICKS) {
        holdRef.current = 0
        setTyped(0)
        setLineIndex((index) => (index + 1) % lines.length)
      }
    },
    TICK_MS,
    typing && isVisible,
  )

  const text = typing ? chars.slice(0, typed).join('') : persona.lines[0]

  return (
    <WidgetShell
      containerRef={containerRef}
      scale={scale}
      padding={{ x: 12, y: 10 }}
      background={
        <GlowBackground
          color="var(--color-primary)"
          animLevel={anim.level}
          shouldAnimate={anim.loop}
          variant="dual"
          size="md"
        />
      }
    >
      <div ref={viewRef} className="lp-persona">
        <div className="lp-persona__portrait">
          <img src={portrait} alt="" width={180} height={180} decoding="async" draggable={false} />
          <span className="lp-persona__tag">{persona.name}</span>
        </div>
        <div className="lp-persona__body">
          <p
            className="lp-widget-caption"
            style={{ fontSize: `${10 * fontScale}px`, fontWeight: 600 }}
          >
            {persona.role}
          </p>
          <div className="lp-bubble" style={{ fontSize: `${12.5 * fontScale}px` }}>
            {/* 视觉上逐字出现；读屏读完整台词，避免逐字播报 */}
            <p className="lp-bubble__text" aria-hidden="true">
              {text}
              {typing && <span className="lp-bubble__caret" />}
            </p>
            <p className="sr-only">{persona.lines.join(' ')}</p>
          </div>
        </div>
      </div>
    </WidgetShell>
  )
})

PersonaWidget.displayName = 'PersonaWidget'
