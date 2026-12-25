/** 商店的目录：发现页是精选、最新和全部的前几个，其余页面是可以排序的列表 */

import type { CSSProperties } from 'react'
import type { StoreCategory, StoreListing } from '../../../services/tappStore'
import { useState } from 'react'
import { useI18n } from '../../../contexts/I18nContext'
import { listingText } from '../../../services/tappStore'
import { FaFilter } from './icons'
import { RotatingText } from './RotatingText'
import { OfficialMark, StoreIcon } from './StoreIcon'
import { StorePreviewFrame } from './StorePreviewFrame'

const FEATURED_LIMIT = 2
const LATEST_LIMIT = 2
const DISCOVER_LIMIT = 10

export type StoreView = 'discover' | 'all' | StoreCategory

interface Actions {
  onOpen: (id: string) => void
  onInstall: () => void
}

function FeatureCard({ app, index, onOpen }: { app: StoreListing, index: number, onOpen: Actions['onOpen'] }) {
  const { t, locale } = useI18n()
  const { name, description, preview } = listingText(app, locale)
  return (
    <button
      type="button"
      className="lp-store-feature"
      style={{ '--lp-app': app.color, '--lp-i': index } as CSSProperties}
      onClick={() => onOpen(app.id)}
    >
      <span className="lp-store-feature__shot" aria-hidden="true">
        {preview && <StorePreviewFrame key={preview.html} preview={preview} title="" />}
      </span>
      <small>{t.site.store.featuredEyebrow}</small>
      <strong>{name}</strong>
      <span className="lp-store-feature__text">{description}</span>
    </button>
  )
}

function AppRow({ app, index, dated, onOpen, onInstall }: { app: StoreListing, index: number, dated?: boolean } & Actions) {
  const { t, locale } = useI18n()
  const s = t.site.store
  const { name, description } = listingText(app, locale)
  const lines = [description || app.author]
  if (dated && app.updatedAt) {
    const startOfDay = (time: number) => new Date(time).setHours(0, 0, 0, 0)
    const days = Math.min(0, Math.round((startOfDay(app.updatedAt) - startOfDay(Date.now())) / 86400000))
    lines.push(s.updatedAgo.replace('{time}', new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(days, 'day')))
  }

  return (
    <li className="lp-store-row" style={{ '--lp-i': Math.min(index, 14) } as CSSProperties}>
      <StoreIcon app={app} />
      <div>
        {/* 按钮的点击范围铺满整行，「安装」叠在它上面 */}
        <button type="button" className="lp-store-row__open" onClick={() => onOpen(app.id)}>
          <span>{name}</span>
          <OfficialMark label={s.official} />
        </button>
        <p><RotatingText lines={lines} /></p>
      </div>
      <button type="button" className="lp-store-get" aria-label={`${s.install} ${name}`} onClick={onInstall}>
        {s.install}
      </button>
    </li>
  )
}

interface StoreCatalogProps extends Actions {
  apps: StoreListing[]
  view: StoreView
  query: string
  onSeeAll: () => void
}

export function StoreCatalog({ apps, view, query, onSeeAll, ...actions }: StoreCatalogProps) {
  const { t, locale } = useI18n()
  const s = t.site.store
  const [sort, setSort] = useState<'name' | 'date'>('name')

  const byName = (a: StoreListing, b: StoreListing) =>
    listingText(a, locale).name.localeCompare(listingText(b, locale).name, locale)
  const byDate = (a: StoreListing, b: StoreListing) => b.updatedAt - a.updatedAt || byName(a, b)
  const rows = (list: StoreListing[], dated?: boolean) => (
    <ul className="lp-store__list">
      {list.map((app, index) => <AppRow key={app.id} app={app} index={index} dated={dated} {...actions} />)}
    </ul>
  )

  const words = query.trim().toLowerCase()
  if (view === 'discover' && !words) {
    return (
      <div className="lp-store__page">
        <h3 className="lp-store__page-title">{s.discover}</h3>
        <section>
          <h4>{s.featured}</h4>
          <div className="lp-store__featured">
            {apps.filter((app) => app.featured).slice(0, FEATURED_LIMIT).map((app, index) => (
              <FeatureCard key={app.id} app={app} index={index} onOpen={actions.onOpen} />
            ))}
          </div>
        </section>
        <section>
          <h4>{s.latest}</h4>
          {rows([...apps].sort(byDate).slice(0, LATEST_LIMIT), true)}
        </section>
        <section>
          <header>
            <h4>{s.all}</h4>
            <button type="button" className="lp-store__see-all" onClick={onSeeAll}>{s.seeAll}</button>
          </header>
          {rows(apps.slice(0, DISCOVER_LIMIT))}
        </section>
      </div>
    )
  }

  const category = view === 'discover' || view === 'all' ? null : view
  const matches = apps
    .filter((app) => (words ? app.keywords.includes(words) : !category || app.category === category))
    .sort(sort === 'date' ? byDate : byName)
  const title = words ? s.search : category ? s.categories[category] : s.all

  return (
    <div className="lp-store__page">
      <h3 className="lp-store__page-title">{title}</h3>
      {matches.length ? (
        <section>
          <div className="lp-store__sort" role="group" aria-label={s.sortLabel}>
            {(['name', 'date'] as const).map((id) => (
              <button key={id} type="button" aria-pressed={sort === id} onClick={() => setSort(id)}>
                {id === 'name' ? s.sortByName : s.sortByDate}
              </button>
            ))}
          </div>
          <div key={sort}>{rows(matches)}</div>
        </section>
      ) : (
        <div className="lp-store__state" role="status">
          <FaFilter aria-hidden="true" />
          <p>{s.empty}</p>
        </div>
      )}
    </div>
  )
}

/** 目录还没读到时的占位，形状和发现页一样 */
export function StoreSkeleton() {
  const rows = (count: number) => (
    <div className="lp-store__list">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="lp-store-row">
          <i className="lp-store-icon" />
          <div><i /><i /></div>
          <i className="lp-store-get" />
        </div>
      ))}
    </div>
  )
  return (
    <div className="lp-store__page lp-store__skeleton" aria-hidden="true">
      <i className="lp-store__page-title" />
      <section>
        <div className="lp-store__featured">
          <i className="lp-store-feature" />
          <i className="lp-store-feature" />
        </div>
      </section>
      <section>{rows(6)}</section>
    </div>
  )
}
