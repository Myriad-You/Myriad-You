/**
 * 首屏 —— 本身就是一张 Myriad 主页
 *
 * 花体大标题 + 站长名片 + 标准 16×4 小组件网格（桌面）：
 * 左半是介绍卡（标题、简介、行动按钮），右半是一组活体小组件。
 * 平板 8 列、手机 4 列时介绍卡占满一行，小组件按格子顺序流式排布。
 */

import type { CSSProperties, ReactNode } from 'react'
import type { WidgetConfig } from '../widgets/types'
import { LuArrowDown, LuSparkles, SiGithub } from '@lib/icons'
import { lazy, Suspense, useMemo } from 'react'
import { projectLinks } from '../../content/landing'
import { getHomeConfig, releaseConfig } from '../../content/site'
import { useI18n } from '../../contexts/I18nContext'
import { usePageReady } from '../../hooks/animation'
import { useAnimationLevel } from '../../hooks/useAnimationLevel'
import { GlowBackground } from '../widgets/shared/GlowBackground'
import { WidgetShell } from '../widgets/shared/WidgetShell'
import { DeployerWidget } from './hero/DeployerWidget'
import { PersonaWidget } from './hero/PersonaWidget'
import { PlatformsWidget } from './hero/PlatformsWidget'
import { ReleaseWidget } from './hero/ReleaseWidget'
import { handleAnchorClick } from './scroll'

const WelcomeWidget = lazy(() =>
  import('../widgets/WelcomeWidget').then((m) => ({ default: m.WelcomeWidget })),
)
const WeatherWidget = lazy(() =>
  import('../widgets/WeatherWidget').then((m) => ({ default: m.WeatherWidget })),
)
const CountdownWidget = lazy(() =>
  import('../widgets/CountdownWidget').then((m) => ({ default: m.CountdownWidget })),
)

const GREETING: WidgetConfig = { id: 'hero-greeting', type: 'welcome', size: '2x2', position: { x: 8, y: 0 } }
const WEATHER: WidgetConfig = { id: 'hero-weather', type: 'weather', size: '2x2', position: { x: 10, y: 0 } }
const COUNTDOWN: WidgetConfig = { id: 'hero-countdown', type: 'countdown', size: '2x2', position: { x: 12, y: 2 } }

interface SlotProps {
  name: 'greeting' | 'weather' | 'persona' | 'platforms' | 'release' | 'deployer'
  size: '2x2' | '4x2'
  index: number
  children: ReactNode
}

/** 一个小组件格：交错入场；懒加载期间先占一张空玻璃卡，布局不跳 */
function Slot({ name, size, index, children }: SlotProps) {
  return (
    <div
      className={`lp-hero__slot lp-hero__slot--${size} lp-hero__slot--${name} lp-pop`}
      style={{ '--i': index } as CSSProperties}
    >
      <Suspense fallback={<div className="glass h-full w-full rounded-xl" />}>
        {children}
      </Suspense>
    </div>
  )
}

interface HeroSectionProps {
  onOpenGenerator: () => void
}

export function HeroSection({ onOpenGenerator }: HeroSectionProps) {
  const { t } = useI18n()
  const ready = usePageReady()
  const anim = useAnimationLevel()
  const home = getHomeConfig(t)
  const hero = t.site.hero

  // 下一次发布还没到：发布格显示倒计时；过了目标日期显示最新版本
  const showCountdown = useMemo(
    () => Date.parse(releaseConfig.targetDate) > Date.now(),
    [],
  )

  return (
    <section
      id="top"
      className="lp-hero"
      tabIndex={-1}
      aria-labelledby="hero-title"
      data-ready={ready ? 'true' : 'false'}
    >
      <div className="lp-container">
        <div className="lp-hero__masthead lp-pop" style={{ '--i': 0 } as CSSProperties}>
          <span className="lp-hero__script" aria-hidden="true">
            {home.title}
          </span>
          <div className="lp-owner glass">
            <span className="lp-owner__avatar">
              <img src={home.avatar} alt="" width={36} height={36} decoding="async" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="lp-owner__name">{home.userName}</span>
              <span className="lp-owner__bio">{home.userBio}</span>
            </span>
          </div>
        </div>

        <div className="lp-hero__grid-wrap">
          <div className="lp-hero__grid">
            <div className="lp-hero__intro lp-pop" style={{ '--i': 1 } as CSSProperties}>
              <WidgetShell
                padding={0}
                background={
                  <GlowBackground
                    color="var(--color-primary)"
                    animLevel={anim.level}
                    shouldAnimate={anim.loop}
                    variant="dual"
                    size="lg"
                  />
                }
              >
                <div className="lp-intro">
                  <div>
                    <div className="lp-intro__badges">
                      <span className="lp-chip lp-chip--accent">
                        <LuSparkles aria-hidden="true" />
                        {hero.badge}
                      </span>
                    </div>
                    <h1 id="hero-title" className="lp-intro__title">
                      <span className="sr-only">Myriad · </span>
                      {hero.title}
                    </h1>
                    <p className="lp-intro__lead">{hero.lead}</p>
                  </div>
                  <div className="lp-intro__actions">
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
              </WidgetShell>
            </div>

            <Slot name="greeting" size="2x2" index={2}>
              <WelcomeWidget config={GREETING} isEditMode={false} />
            </Slot>
            <Slot name="weather" size="2x2" index={3}>
              <WeatherWidget config={WEATHER} isEditMode={false} />
            </Slot>
            <Slot name="persona" size="4x2" index={4}>
              <PersonaWidget />
            </Slot>
            <Slot name="platforms" size="4x2" index={5}>
              <PlatformsWidget />
            </Slot>
            <Slot name="release" size="2x2" index={6}>
              {showCountdown ? (
                <CountdownWidget config={COUNTDOWN} isEditMode={false} />
              ) : (
                <ReleaseWidget />
              )}
            </Slot>
            <Slot name="deployer" size="2x2" index={7}>
              <DeployerWidget onOpen={onOpenGenerator} />
            </Slot>
          </div>
        </div>
      </div>
    </section>
  )
}
