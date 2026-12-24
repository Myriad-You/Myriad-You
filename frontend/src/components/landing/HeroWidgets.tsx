/**
 * 首屏背景：两排小组件从她身后缓缓流过
 *
 * 逐张对照主仓库 frontend/src/components/widgets 里的真实小组件：2×2 按 150px、格距 8px，
 * 内边距、字号、圆角都取源码里的数值，由 CSS 的 --u 等比缩放；底色走全站的 --surface-* 令牌。
 * 排列、文字与数字沿用产品巡览录屏里的那套演示数据（均为虚构）。
 * 纯装饰：不可点、读屏跳过。
 */

import type { CSSProperties, ReactNode } from 'react'
import { LuGitFork, LuStar } from '@lib/icons'
import { SiMaildotru } from 'react-icons/si'
import { PLATFORMS } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'

type PlatformId = (typeof PLATFORMS)[number]['id']

const PLATFORM_BY_ID = new Map(PLATFORMS.map((platform) => [platform.id, platform]))
/** 每排重复三份：最宽的屏幕上也接得上，位移恰好一份时首尾无缝 */
const COPIES = [0, 1, 2]
/** 近 12 周的贡献热力图，一位数字是一天的深浅（0-9），由演示数据算出 */
const HEATMAP = Array.from(
  '101031004021412241430050043033063311303002003003237030042860740304663130309000057000',
  (level, day) => ({ day, opacity: level === '0' ? 0.12 : 0.15 + (Number(level) / 9) * 0.85 }),
)
const LANGUAGES = [
  { name: 'TypeScript', share: 68, color: '#3178c6' },
  { name: 'Rust', share: 22, color: '#dea584' },
  { name: 'CSS', share: 10, color: '#3b82f6' },
]

function PlatformIcon({ id }: { id: PlatformId }) {
  const Icon = PLATFORM_BY_ID.get(id)?.icon
  return Icon ? <Icon /> : null
}

/** 卡片外壳，对应 WidgetShell + GlowBackground：右上角一团主题色柔光 */
function Card({ kind, glow, children }: { kind: string, glow?: string, children: ReactNode }) {
  return (
    <div
      className={`lp-widget lp-widget--${kind}`}
      style={glow ? ({ '--glow': glow } as CSSProperties) : undefined}
    >
      {children}
    </div>
  )
}

/** 图片都裁自 Myriad 自己的壁纸与角色立绘，不用真实作品的封面 */
function Cover({ name, children }: { name: string, children?: ReactNode }) {
  return (
    <div className="lp-widget__cover">
      <img src={`/hero/${name}.webp`} alt="" decoding="async" draggable={false} />
      {children}
    </div>
  )
}

/** 报告卡左下角的平台标签，对应 CardLogoPill */
function LogoPill({ id, titles }: { id: PlatformId, titles?: readonly string[] }) {
  return (
    <div className="lp-widget__pill" data-brand={id} data-stacked={titles && titles.length > 1 ? '' : undefined}>
      <PlatformIcon id={id} />
      {titles ? <div>{titles.map((title) => <span key={title}>{title}</span>)}</div> : null}
    </div>
  )
}

function Tile({ color, darkColor, children }: {
  color: string
  darkColor?: string
  children: ReactNode
}) {
  return (
    <div
      className="lp-widget lp-widget--tile"
      style={{ '--glow': color, '--brand': color, '--brand-dark': darkColor ?? color } as CSSProperties}
    >
      {children}
    </div>
  )
}

function PlatformTile({ id }: { id: PlatformId }) {
  const platform = PLATFORM_BY_ID.get(id)
  if (!platform) return null
  return (
    <Tile color={platform.color} darkColor={platform.darkColor}>
      <PlatformIcon id={id} />
    </Tile>
  )
}

function Row({ children, reverse = false }: { children: ReactNode, reverse?: boolean }) {
  return (
    <div className="lp-wall__row" data-reverse={reverse || undefined}>
      {COPIES.map((copy) => (
        <div key={copy} className="lp-wall__set">{children}</div>
      ))}
    </div>
  )
}

export function HeroWidgets() {
  const { t } = useI18n()
  const w = t.site.hero.widgets

  return (
    <div className="lp-wall" aria-hidden="true">
      <Row>
        <Card kind="welcome" glow="var(--color-primary)">
          <img src="/icons/widgets/welcome.webp" alt="" />
          <strong>{w.greeting}</strong>
          <small>{w.date}</small>
        </Card>
        <div className="lp-widget-tiles">
          <PlatformTile id="github" />
          <PlatformTile id="steam" />
          <PlatformTile id="bangumi" />
          <Tile color="#0078d4" darkColor="#4aa3ff"><SiMaildotru /></Tile>
        </div>
        <Card kind="report" glow="#1b2838">
          <div className="lp-widget__shade"><Cover name="garden" /></div>
          <LogoPill id="steam" titles={['Orbital Garden']} />
        </Card>
        <Card kind="report" glow="#f09199">
          <Cover name="crossing"><b className="lp-widget__rate">10</b></Cover>
          <Cover name="traveller"><b className="lp-widget__rate">10</b></Cover>
          <LogoPill id="bangumi" titles={[w.animeFirst, w.animeSecond]} />
        </Card>
        <Card kind="friend">
          <img src="/hero/friend.webp" alt="" decoding="async" />
          <strong>{w.friend}</strong>
          <small>{w.friendNote}</small>
        </Card>
        <Card kind="github" glow="#24292e">
          <div className="lp-widget__stats">
            <em>{w.devLevel}</em>
            <p><b>1336</b>{w.commits}</p>
            <p><b>12</b>{w.repos}</p>
          </div>
          <div className="lp-widget__heat">
            <div>{HEATMAP.map(({ day, opacity }) => <i key={day} style={{ opacity }} />)}</div>
            <span><LuStar />520</span>
          </div>
          <div className="lp-widget__langs">
            <p>
              {LANGUAGES.map((lang) => (
                <span key={lang.name}>
                  <i style={{ background: lang.color }} />
                  {lang.name}
                  <small>{`${lang.share}%`}</small>
                </span>
              ))}
            </p>
            <div>
              {LANGUAGES.map((lang) => (
                <i key={lang.name} style={{ width: `${lang.share}%`, background: lang.color }} />
              ))}
            </div>
          </div>
          <LogoPill id="github" />
        </Card>
      </Row>

      <Row reverse>
        <Card kind="weather" glow="#f59e0b">
          <img src="/icons/weather/partly-cloudy.webp" alt="" />
          <p>
            <strong>19°C</strong>
            <span>{w.weather}</span>
          </p>
          <small>{w.city}</small>
          <div>
            <span><img src="/icons/weather/humidity.webp" alt="" />58%</span>
            <span><img src="/icons/weather/wind.webp" alt="" />9</span>
            <span data-good><img src="/icons/weather/air-good.webp" alt="" />32</span>
          </div>
        </Card>
        <Card kind="report" glow="#e60026">
          <Cover name="tidal" />
          <Cover name="echo" />
          <LogoPill id="netease" titles={['Night Signals', 'Tidal Echo']} />
        </Card>
        <Card kind="report" glow="#24292e">
          <div className="lp-widget__repo">
            <p>{w.repo}</p>
            <div>
              <span><LuStar />320</span>
              <span><LuGitFork />41</span>
            </div>
          </div>
          <LogoPill id="github" titles={['lanterns']} />
        </Card>
        <Card kind="music" glow="var(--color-primary)">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
          </svg>
          <img src="/hero/signals.webp" alt="" decoding="async" />
          <p>
            <strong>Night Signals</strong>
            <span>Lumen</span>
          </p>
          <div>
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </div>
        </Card>
        <Card kind="activity" glow="#8b5cf6">
          <h3>{w.recent}</h3>
          <div>
            <Cover name="played">
              <p>
                <strong>{w.played}</strong>
                <span>Orbital Garden</span>
              </p>
              <span className="lp-widget__badge" data-brand="steam"><PlatformIcon id="steam" /></span>
            </Cover>
            <Cover name="planes">
              <p><strong>{w.added}</strong></p>
              <span className="lp-widget__badge" data-brand="bangumi"><PlatformIcon id="bangumi" /></span>
            </Cover>
          </div>
        </Card>
      </Row>
    </div>
  )
}
