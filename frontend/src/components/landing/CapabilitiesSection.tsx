/**
 * 更多能力 —— 便当格
 * 4 列时三行正好排满（2+1+1 / 1+2+1 / 1+1+2），2 列时首格横跨一整行
 */

import { SiDiscord, SiQq, SiTelegram } from '@lib/icons'
import { CAPABILITIES } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { Reveal } from './Reveal'
import { LandingSection, SectionHeading } from './Section'

const GROUP_BRANDS = [
  { id: 'qq', icon: SiQq, color: '#12b7f5' },
  { id: 'telegram', icon: SiTelegram, color: '#26a5e4' },
  { id: 'discord', icon: SiDiscord, color: '#5865f2' },
] as const

export function CapabilitiesSection() {
  const { t } = useI18n()
  const c = t.site.capabilities

  return (
    <LandingSection id="capabilities">
      <SectionHeading id="capabilities" heading={c} />

      <ul className="lp-bento">
        {CAPABILITIES.map((capability, index) => {
          const Icon = capability.icon
          const copy = c.items[capability.id]
          const classes = [
            capability.wide && 'lp-bento__item--wide',
            index === 0 && 'lp-bento__item--lead',
          ]
            .filter(Boolean)
            .join(' ')
          return (
            <li key={capability.id} className={classes || undefined}>
              <Reveal delay={(index % 4) * 70} className="h-full">
                <article
                  className={`lp-bento__item glass h-full${index === 0 ? ' lp-bento__item--accent' : ''}`}
                >
                  <span className="lp-icon-tile" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <h3 className="lp-bento__title">{copy.title}</h3>
                    <p className="lp-bento__body">{copy.body}</p>
                  </div>
                  {capability.id === 'groups' && (
                    <div className="lp-bento__brands" aria-hidden="true">
                      {GROUP_BRANDS.map(({ id, icon: Brand, color }) => (
                        <span key={id} className="lp-bento__brand" style={{ color }}>
                          <Brand />
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </LandingSection>
  )
}
