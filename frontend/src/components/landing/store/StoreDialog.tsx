/**
 * Tapp 商店窗口：版式和用词照着 Myriad 里的商店做，目录实时读取官方商店
 *
 * 官网不登录任何实例，所以没有「已安装」；点「安装」会提示去自己的 Myriad 里装。
 * 目录读到后一直留着，关掉再开不用重新加载；想看最新的点「刷新」。
 */

import type { IconType } from 'react-icons'
import type { StoreCategory, StoreListing } from '../../../services/tappStore'
import type { StoreView } from './StoreCatalog'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useI18n } from '../../../contexts/I18nContext'
import { loadStore, STORE_CATEGORIES } from '../../../services/tappStore'
import { useBackdropClose } from '../hooks'
import {
  FaArrowLeft,
  FaCog,
  FaCompass,
  FaDatabase,
  FaExclamationTriangle,
  FaGamepad,
  FaGithub,
  FaHome,
  FaLink,
  FaMagic,
  FaMusic,
  FaRobot,
  FaSearch,
  FaSync,
  FaTh,
  FaTimes,
  FaTimesCircle,
  FaWrench,
} from './icons'
import { StoreCatalog, StoreSkeleton } from './StoreCatalog'
import { StoreDetail } from './StoreDetail'
import './store.css'

const CATEGORY_ICONS: Record<StoreCategory, IconType> = {
  ai: FaRobot,
  data: FaDatabase,
  developer: FaWrench,
  game: FaGamepad,
  media: FaMusic,
  productivity: FaMagic,
  social: FaLink,
  utility: FaCog,
}

const HINT_DURATION = 5000

function SearchField({ value, onChange }: { value: string, onChange: (value: string) => void }) {
  const { t } = useI18n()
  const s = t.site.store
  return (
    <div className="lp-store__search">
      <FaSearch aria-hidden="true" />
      <input
        type="search"
        value={value}
        placeholder={`${s.search}...`}
        aria-label={s.search}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button type="button" aria-label={s.clearSearch} onClick={() => onChange('')}>
          <FaTimesCircle aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

/** 详情页顶部的圆按钮：返回，和应用自己的主页、源码 */
function DetailBar({ app, onBack }: { app: StoreListing, onBack: () => void }) {
  const { t } = useI18n()
  const s = t.site.store
  const links = [
    { href: app.homepage, label: s.homepage, Icon: FaHome },
    { href: app.repository, label: s.repository, Icon: FaGithub },
  ]
  return (
    <div className="lp-store__detail-bar">
      <button type="button" className="glass" aria-label={s.back} title={s.back} onClick={onBack}>
        <FaArrowLeft aria-hidden="true" />
      </button>
      {links.map(({ href, label, Icon }) => href && (
        <a key={label} className="glass" href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}

interface StoreDialogProps {
  open: boolean
  /** 正在看的应用；null 是目录 */
  appId: string | null
  onSelect: (id: string | null) => void
  onClose: () => void
}

export function StoreDialog({ open, appId, onSelect, onClose }: StoreDialogProps) {
  const { t } = useI18n()
  const s = t.site.store
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const backdrop = useBackdropClose(onClose)
  const [apps, setApps] = useState<StoreListing[] | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [view, setView] = useState<StoreView>('discover')
  const [query, setQuery] = useState('')
  /** 每点一次「安装」加一，提示重新计时 */
  const [hint, setHint] = useState(0)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      // 浏览器默认聚焦搜索框，手机上会弹出键盘
      headingRef.current?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const loading = open && status === 'loading'
  const refreshing = apps !== null
  useEffect(() => {
    if (!loading) return
    const controller = new AbortController()
    loadStore(controller.signal, refreshing).then((listings) => {
      setApps(listings)
      setStatus('ready')
    }, (error: unknown) => {
      if (controller.signal.aborted) return
      console.warn('[Tapp store] Unable to load the catalog', error)
      setStatus('failed')
    })
    return () => controller.abort()
  }, [loading, refreshing])

  useEffect(() => {
    if (!hint) return
    const timer = setTimeout(setHint, HINT_DURATION, 0)
    return () => clearTimeout(timer)
  }, [hint])

  const selected = apps?.find(({ id }) => id === appId)
  const retry = () => setStatus('loading')
  const install = () => setHint((count) => count + 1)
  const show = (next: StoreView) => {
    setView(next)
    setQuery('')
    onSelect(null)
  }
  const search = (value: string) => {
    setQuery(value)
    onSelect(null)
  }
  const isCurrent = (id: StoreView) => !query.trim() && view === id

  const places = [
    { id: 'discover', label: s.discover, Icon: FaCompass },
    { id: 'all', label: s.all, Icon: FaTh },
  ] as const
  const categories = STORE_CATEGORIES.map((id) => ({ id, label: s.categories[id], Icon: CATEGORY_ICONS[id] }))
  const navItem = ({ id, label, Icon }: { id: StoreView, label: string, Icon: IconType }) => (
    <button key={id} type="button" aria-current={isCurrent(id) ? 'page' : undefined} onClick={() => show(id)}>
      <Icon aria-hidden="true" />
      {label}
    </button>
  )
  const refreshButton = (label?: string) => (
    <button
      type="button"
      className="lp-store__refresh"
      disabled={loading}
      aria-label={s.refresh}
      data-busy={loading}
      onClick={retry}
    >
      <FaSync aria-hidden="true" />
      {label}
    </button>
  )

  return (
    <dialog
      ref={dialogRef}
      className="lp-dialog"
      aria-labelledby="store-title"
      onClose={onClose}
      {...backdrop}
    >
      <div className="lp-dialog__inner">
        <header className="lp-store__titlebar">
          <img src="/icons/tapp/store.webp" alt="" width={20} height={20} />
          <h2 ref={headingRef} id="store-title" tabIndex={-1}>{s.title}</h2>
          <button type="button" aria-label={t.common.close} onClick={onClose}>
            <FaTimes aria-hidden="true" />
          </button>
        </header>

        <div className="lp-store">
          <div className="lp-store__workspace">
            <aside className="lp-store__sidebar">
              <SearchField value={query} onChange={search} />
              <nav aria-label={s.title}>
                <h3>{s.library}</h3>
                {places.map(navItem)}
                <h3>{s.browse}</h3>
                {categories.map(navItem)}
              </nav>
              <div className="lp-store__tools">{refreshButton(s.refresh)}</div>
            </aside>

            <div className="lp-store__main">
              {/* 窄屏没有侧栏，搜索和分类放在顶上 */}
              <div className="lp-store__chrome" hidden={Boolean(selected)}>
                <div>
                  <SearchField value={query} onChange={search} />
                  {refreshButton()}
                </div>
                <div className="lp-store__pills" role="group" aria-label={s.categoryLabel}>
                  {[...places, ...categories].map(({ id, label }) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={isCurrent(id)}
                      onClick={(event) => {
                        event.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
                        show(id)
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {selected && (
                <div key={selected.id} className="lp-store__view lp-store__view--detail">
                  <DetailBar app={selected} onBack={() => onSelect(null)} />
                  <StoreDetail app={selected} onInstall={install} />
                </div>
              )}

              {/* 看详情时目录只是藏起来，返回后还在原来的位置 */}
              <div key={query.trim() ? 'search' : view} className="lp-store__view" hidden={Boolean(selected)}>
                {status === 'failed' && (
                  <div className={apps ? 'lp-store__banner' : 'lp-store__state'} role="alert">
                    <FaExclamationTriangle aria-hidden="true" />
                    <p>{s.loadError}</p>
                    <button type="button" onClick={retry}>{t.site.configGenerator.retry}</button>
                  </div>
                )}
                {apps ? (
                  <StoreCatalog
                    apps={apps}
                    view={view}
                    query={query}
                    onSeeAll={() => show('all')}
                    onOpen={onSelect}
                    onInstall={install}
                  />
                ) : status === 'loading' && (
                  <>
                    <p className="sr-only" role="status">{s.loading}</p>
                    <StoreSkeleton />
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="lp-store__hint" role="status">
            {hint > 0 && <p key={hint}>{s.installHint}</p>}
          </div>
        </div>
      </div>
    </dialog>
  )
}
