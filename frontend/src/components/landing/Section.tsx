import type { ReactNode } from 'react'
import type { SiteSectionHeading } from '../../i18n/site/types'
import { Reveal } from './Reveal'

interface LandingSectionProps {
  id: string
  className?: string
  children: ReactNode
}

/** 板块外壳：锚点 + 可聚焦（跳转后焦点落在板块上）+ 统一容器 */
export function LandingSection({ id, className, children }: LandingSectionProps) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className={className ? `lp-section ${className}` : 'lp-section'}
    >
      <div className="lp-container">{children}</div>
    </section>
  )
}

interface SectionHeadingProps {
  id: string
  heading: SiteSectionHeading
  align?: 'start' | 'center'
}

/**
 * 板块标题：花体装饰词（与主页大标题同一套字体与自适应色）压在粗体标题身后，
 * 复刻主页「花体大标题 + 名片」的叠压关系。
 */
export function SectionHeading({ id, heading, align = 'start' }: SectionHeadingProps) {
  return (
    <Reveal
      className={align === 'center' ? 'lp-heading lp-heading--center' : 'lp-heading'}
    >
      <p className="lp-heading__kicker">{heading.kicker}</p>
      <span className="lp-heading__script" aria-hidden="true">
        {heading.script}
      </span>
      <h2 id={`${id}-title`} className="lp-heading__title">
        {heading.title}
      </h2>
      <p className="lp-heading__lead">{heading.lead}</p>
    </Reveal>
  )
}
