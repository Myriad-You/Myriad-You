/**
 * 页头：左边 logo、中间板块导航、右边 GitHub 星标
 *
 * 首屏里都不带底，往下滚时先收起，免得和大标题叠在一起；
 * 滚过首屏再滑出来，导航与 GitHub 垫上玻璃胶囊。
 * 左右两块与正文边线对齐。小屏收起中间的导航，右边那块多一个菜单按钮。
 * 当前板块随滚动高亮，并带上图标；小屏菜单每项都带。
 */

import type { NavSectionId } from '../../content/landing'
import { LuStar, SiGithub } from '@lib/icons'
import { useCallback, useEffect, useRef, useState } from 'react'
import { NAV_SECTION_ICONS, NAV_SECTIONS, projectLinks } from '../../content/landing'
import { siteName } from '../../content/site'
import { useI18n } from '../../contexts/I18nContext'
import { useGithubMeta } from '../../services/githubMeta'
import { useActiveSection, useHeaderPlace, useSlidingIndicator } from './hooks'
import { handleAnchorClick } from './scroll'

function formatStars(count: number, locale: string): string {
  return new Intl.NumberFormat(locale, {
    notation: count >= 10000 ? 'compact' : 'standard',
    maximumFractionDigits: 1,
  }).format(count)
}

export function SiteHeader() {
  const { t, locale, format } = useI18n()
  const nav = t.site.nav
  const current = useActiveSection(NAV_SECTIONS)
  // 点击后高亮直接滑到目标，不随页面滚动逐个经过中间的板块；到达后交还给滚动位置
  const [target, setTarget] = useState<NavSectionId | null>(null)
  const active = target ?? current
  useEffect(() => {
    if (target === null) return
    if (target === current) {
      setTarget(null)
      return
    }
    // 滚动被打断时也要交还
    const timer = window.setTimeout(setTarget, 1500, null)
    return () => window.clearTimeout(timer)
  }, [target, current])
  const { listRef, indicatorRef, itemRef } = useSlidingIndicator<NavSectionId, HTMLDivElement>(
    active as NavSectionId | null,
  )
  const { stars } = useGithubMeta()
  const place = useHeaderPlace()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  // 菜单：Esc / 点外面关闭；关闭后焦点回到菜单按钮
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (
        !menuRef.current?.contains(target) &&
        !menuButtonRef.current?.contains(target)
      ) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  // 视口变宽到桌面布局时收起菜单
  useEffect(() => {
    if (!menuOpen) return
    const query = window.matchMedia('(min-width: 1024px)')
    const onChange = () => query.matches && setMenuOpen(false)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [menuOpen])

  const starsLabel = format(nav.stars, { count: stars })

  return (
    <header className="lp-header" data-place={place} data-menu={menuOpen || undefined}>
      <a className="lp-skip" href="#main-content">
        {nav.skipToContent}
      </a>

      <div className="lp-header__inner lp-container">
        <a
          className="lp-nav__brand"
          href="#top"
          onClick={(event) => handleAnchorClick(event, 'top', closeMenu)}
          aria-label={`${siteName} · ${nav.backToTop}`}
        >
          <img src="/logo.webp" alt="" width={40} height={40} decoding="async" />
        </a>

        <nav className="lp-island lp-nav" aria-label={nav.label}>
          <div ref={listRef} className="lp-nav__links">
            <span ref={indicatorRef} className="lp-indicator" aria-hidden="true" />
            <ul>
              {NAV_SECTIONS.map((id) => {
                const Icon = NAV_SECTION_ICONS[id]
                return (
                  <li key={id}>
                    <a
                      ref={itemRef(id)}
                      className="lp-nav__link"
                      href={`#${id}`}
                      aria-current={active === id ? 'true' : undefined}
                      onClick={(event) => handleAnchorClick(event, id, () => setTarget(id))}
                    >
                      <span className="lp-nav__icon" data-grow aria-hidden="true">
                        <Icon />
                      </span>
                      {nav[id]}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </nav>

        <div className="lp-island lp-header__end">
          <a
            className="lp-nav__icon-btn"
            href={projectLinks.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={starsLabel}
            title={starsLabel}
          >
            <SiGithub aria-hidden="true" />
            <span className="lp-nav__stars" aria-hidden="true">
              <LuStar />
              {formatStars(stars, locale)}
            </span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="lp-nav__icon-btn lp-nav__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="lp-menu"
            aria-label={menuOpen ? nav.closeMenu : nav.menu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="lp-burger" aria-hidden="true" />
          </button>
        </div>

        {/* 收起时由样式隐藏，展开与收起才都有过渡 */}
        <nav id="lp-menu" ref={menuRef} className="lp-menu" aria-label={nav.label}>
          <ul>
            {NAV_SECTIONS.map((id) => {
              const Icon = NAV_SECTION_ICONS[id]
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'true' : undefined}
                    onClick={(event) => handleAnchorClick(event, id, closeMenu)}
                  >
                    <Icon aria-hidden="true" />
                    {nav[id]}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
