/**
 * 应用 —— Tapp 商店里的真实应用，每次打开页面随机挑：上面三张界面（一大两小），下面一组图标
 *
 * 名单、图标和截图由 `pnpm sync:tapps` 从 tapp-store 同步；点任何一个都在商店窗口里打开它的详情。
 */

import type { FeaturedAppId } from '../../i18n/site/types'
import { LuBookOpen, LuStore } from '@lib/icons'
import { useState } from 'react'
import { appIcon, appName, appShot, FEATURED_APPS, STORE_APPS, TAPP_GUIDE_TOPICS } from '../../content/landing'
import { useI18n } from '../../contexts/I18nContext'
import { AppIcon } from './AppIcon'
import { Reveal } from './Reveal'
import { LandingSection, SectionHeading } from './Section'

const SHOWN = 3
const MORE = 12

function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function pickApps() {
  const shown = shuffle(FEATURED_APPS).slice(0, SHOWN)
  const more = shuffle(STORE_APPS.filter((app) => !shown.some(({ id }) => id === app.id))).slice(0, MORE)
  return { shown, more }
}

interface AppsSectionProps {
  /** 打开商店；给出 id 时直接到那个应用 */
  onOpenStore: (id?: string) => void
  /** 打开开发教程；给出一节的 id 时直接翻到那一节 */
  onOpenGuide: (section?: string) => void
}

export function AppsSection({ onOpenStore, onOpenGuide }: AppsSectionProps) {
  const { t, locale } = useI18n()
  const a = t.site.apps
  const [{ shown, more }] = useState(pickApps)

  return (
    <LandingSection id="apps">
      <SectionHeading id="apps" heading={a} />

      <ul className="lp-apps">
        {shown.map((app, index) => (
          <li key={app.id}>
            <Reveal delay={index * 60}>
              <button type="button" className="lp-app" aria-haspopup="dialog" onClick={() => onOpenStore(app.id)}>
                <span className="lp-app__shot">
                  <img src={appShot(app, locale)} alt="" width={1280} height={800} loading="lazy" decoding="async" />
                </span>
                <span className="lp-app__bar">
                  <AppIcon color={app.color} src={appIcon(app)} glyph={app.glyph} />
                  <span className="lp-app__text">
                    <span className="lp-app__name">
                      <strong>{appName(app, locale)}</strong>
                      <span>{app.author}</span>
                    </span>
                    <span className="lp-app__desc">{a.items[app.id as FeaturedAppId]}</span>
                  </span>
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="lp-more">
        <div className="lp-more__head">
          <h3 className="lp-more__title">{a.moreTitle}</h3>
          <button
            type="button"
            className="lp-btn lp-btn--primary"
            aria-haspopup="dialog"
            onClick={() => onOpenStore()}
          >
            <LuStore aria-hidden="true" />
            {a.openStore}
          </button>
        </div>
        <ul className="lp-more__list">
          {more.map((app) => (
            <li key={app.id}>
              <button type="button" aria-haspopup="dialog" onClick={() => onOpenStore(app.id)}>
                <AppIcon color={app.color} src={appIcon(app)} glyph={app.glyph} />
                <span>{appName(app, locale)}</span>
              </button>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="lp-make">
        <div>
          <h3 className="lp-more__title">{a.makeTitle}</h3>
          <p>{a.makeBody}</p>
        </div>
        <ul>
          <li>
            <button type="button" className="lp-btn lp-btn--ghost" aria-haspopup="dialog" onClick={() => onOpenGuide()}>
              <LuBookOpen aria-hidden="true" />
              {a.openGuide}
            </button>
          </li>
          {TAPP_GUIDE_TOPICS.map((id) => (
            <li key={id}>
              <button type="button" className="lp-make__topic" aria-haspopup="dialog" onClick={() => onOpenGuide(id)}>
                {a.topics[id]}
              </button>
            </li>
          ))}
        </ul>
      </Reveal>
    </LandingSection>
  )
}
