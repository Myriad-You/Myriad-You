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
}

/** 板块标题：标题在左、导语在右，底边对齐；花体字只留给首屏 */
export function SectionHeading({ id, heading }: SectionHeadingProps) {
  return (
    <Reveal className="lp-heading">
      <h2 id={`${id}-title`} className="lp-heading__title">
        {heading.title}
      </h2>
      <p className="lp-heading__lead">{heading.lead}</p>
    </Reveal>
  )
}
