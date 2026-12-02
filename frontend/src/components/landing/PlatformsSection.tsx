/**
 * 平台 —— 11 个平台各一张卡，第 12 格是「同一个数据库」的汇总卡，
 * 2 / 3 / 4 列时都能把网格排满
 */

import type { CSSProperties } from 'react'
import { LuDatabase } from '@lib/icons'
import { PLATFORMS } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { Reveal } from './Reveal'
import { LandingSection, SectionHeading } from './Section'

export function PlatformsSection() {
  const { t } = useI18n()
  const p = t.site.platforms

  return (
    <LandingSection id="platforms">
      <SectionHeading id="platforms" heading={p} />

      <ul className="lp-platforms">
        {PLATFORMS.map((platform, index) => {
          const Icon = platform.icon
          const copy = p.items[platform.id]
          return (
            <li key={platform.id}>
              <Reveal delay={(index % 4) * 60} className="h-full">
                <div
                  className="lp-platform glass h-full"
                  style={
                    {
                      '--lp-brand': platform.color,
                      '--lp-brand-dark': platform.darkColor,
                    } as CSSProperties
                  }
                >
                  <span className="lp-platform__logo" aria-hidden="true">
                    <Icon />
                  </span>
                  <div className="min-w-0">
                    <p className="lp-platform__name">{copy.name}</p>
                    <p className="lp-platform__data">{copy.data}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          )
        })}

        <li>
          <Reveal delay={180} className="h-full">
            <div className="lp-platform lp-platform--summary glass h-full">
              <span className="lp-icon-tile" aria-hidden="true">
                <LuDatabase />
              </span>
              <div className="min-w-0">
                <p className="lp-platform__name">{p.flowStore}</p>
                <p className="lp-platform__flow">
                  {p.flowOutputs.map((output, index) => (
                    <span key={output}>
                      {index > 0 && <span aria-hidden="true"> · </span>}
                      {output}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </Reveal>
        </li>
      </ul>
    </LandingSection>
  )
}
