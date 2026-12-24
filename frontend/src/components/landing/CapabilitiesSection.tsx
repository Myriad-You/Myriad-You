/**
 * 更多能力 —— 九项同级，发丝线分隔的文字格；3 列三行或手机单列都正好排满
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

      <ul className="lp-caps">
        {CAPABILITIES.map((capability, index) => {
          const Icon = capability.icon
          const copy = c.items[capability.id]
          return (
            <li key={capability.id}>
              <Reveal delay={(index % 3) * 60}>
                <h3 className="lp-caps__title">
                  <Icon aria-hidden="true" />
                  {copy.title}
                </h3>
                <p className="lp-caps__body">{copy.body}</p>
                {capability.id === 'groups' && (
                  <div className="lp-caps__brands" aria-hidden="true">
                    {GROUP_BRANDS.map(({ id, icon: Brand, color }) => (
                      <Brand key={id} style={{ color }} />
                    ))}
                  </div>
                )}
              </Reveal>
            </li>
          )
        })}
      </ul>
    </LandingSection>
  )
}
