/**
 * 社区 —— 上面左边是标题、右边是入口方块，下面是贡献者名单
 *
 * GitHub 用主色、占一整列；四个社群排成 2×2，各写清账号和用途，QQ 群点一下复制群号。
 */

import type { CSSProperties } from 'react'
import type { IconType } from 'react-icons'
import {
  LuCheck,
  SiDiscord,
  SiQq,
  SiTelegram,
  SiX,
} from '@lib/icons'
import { communityLinks } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { showError } from '../../utils/toastManager'
import { Contributors } from './Contributors'
import { useCopy } from './hooks'
import { RepoCard } from './RepoCard'
import { Reveal } from './Reveal'
import { LandingSection } from './Section'

const external = { target: '_blank', rel: 'noopener noreferrer' } as const

interface Channel {
  id: 'discord' | 'x' | 'telegram'
  icon: IconType
  /** 图标颜色；X 是黑白标，跟随正文色 */
  color: string
}

const CHANNELS: readonly Channel[] = [
  { id: 'discord', icon: SiDiscord, color: '#5865f2' },
  { id: 'x', icon: SiX, color: 'var(--lp-ink)' },
  { id: 'telegram', icon: SiTelegram, color: '#26a5e4' },
]
const QQ_COLOR = '#12b7f5'

/** 名称旁边那行小字：服务器名或账号 */
const NOTES: Record<Channel['id'], string> = {
  discord: 'Myriad You',
  x: '@myriadyou',
  telegram: '@myriadyou',
}

const tint = (color: string) => ({ '--lp-brand': color }) as CSSProperties

export function CommunitySection() {
  const { t } = useI18n()
  const c = t.site.community
  const { state, copy } = useCopy()
  const copied = state === 'copied'

  const copyQq = async () => {
    // 复制不了就把群号亮出来，让人手动抄
    if (!await copy(communityLinks.qqGroup)) {
      showError(communityLinks.qqGroup, t.site.deploy.copyFailed)
    }
  }

  const qqLabel = `${c.qq.action} ${communityLinks.qqGroup}`

  return (
    <LandingSection id="community">
      <Reveal className="lp-community">
        <div>
          <h2 id="community-title" className="lp-heading__title">{c.title}</h2>
          <p className="lp-heading__lead">{c.lead}</p>
        </div>

        <ul className="lp-dock">
          <li>
            <RepoCard />
          </li>
          {CHANNELS.map(({ id, icon: Icon, color }) => (
            <li key={id}>
              <a
                className="lp-dock__tile glass"
                style={tint(color)}
                href={communityLinks[id]}
                {...external}
              >
                <Icon aria-hidden="true" />
                <span className="lp-dock__body">
                  <span className="lp-dock__name">
                    <strong>{c[id].title}</strong>
                    <span>{NOTES[id]}</span>
                  </span>
                  <span>{c[id].desc}</span>
                </span>
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              className="lp-dock__tile glass"
              style={tint(QQ_COLOR)}
              aria-label={qqLabel}
              onClick={copyQq}
            >
              {copied ? <LuCheck aria-hidden="true" /> : <SiQq aria-hidden="true" />}
              <span className="lp-dock__body">
                <span className="lp-dock__name">
                  <strong>{c.qq.title}</strong>
                  <span>{communityLinks.qqGroup}</span>
                </span>
                <span>{copied ? c.qq.copied : c.qq.desc}</span>
              </span>
            </button>
            <span className="sr-only" role="status">{copied ? c.qq.copied : ''}</span>
          </li>
        </ul>
      </Reveal>
      <Contributors />
    </LandingSection>
  )
}
