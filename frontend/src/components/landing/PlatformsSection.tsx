/**
 * 平台 —— 11 个平台按「玩过的 / 看过听过的 / 常待的地方」分三组，每组一行，发丝线分隔
 */

import type { CSSProperties } from 'react'
import { PLATFORM_GROUPS, PLATFORMS } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { Reveal } from './Reveal'
import { LandingSection, SectionHeading } from './Section'

const PLATFORM_BY_ID = new Map(PLATFORMS.map((platform) => [platform.id, platform]))

export function PlatformsSection() {
  const { t } = useI18n()
  const p = t.site.platforms

  return (
    <LandingSection id="platforms">
      <SectionHeading id="platforms" heading={p} />

      <div className="lp-sources">
        {PLATFORM_GROUPS.map((group, index) => (
          <Reveal key={group.id} delay={index * 80} className="lp-source">
            <h3 className="lp-source__title">{p.groups[group.id]}</h3>
            <ul className="lp-source__list">
              {group.platforms.map((id) => {
                const platform = PLATFORM_BY_ID.get(id)
                if (!platform) return null
                const Icon = platform.icon
                return (
                  <li
                    key={id}
                    className="lp-platform"
                    style={
                      {
                        '--lp-brand': platform.color,
                        '--lp-brand-dark': platform.darkColor,
                      } as CSSProperties
                    }
                  >
                    <Icon className="lp-platform__logo" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="lp-platform__name">{p.items[id].name}</p>
                      <p className="lp-platform__data">{p.items[id].data}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </LandingSection>
  )
}
