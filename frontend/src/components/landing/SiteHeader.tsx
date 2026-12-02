/**
 * 页头导航岛
 *
 * 与右上角控制岛同一套材质（白 90% + 20px 模糊 + 胶囊），桌面端居中展示板块链接，
 * 小屏收成「头像 + 菜单」并展开为玻璃面板。当前板块随滚动高亮。
 */

import type { NavSectionId } from '../../content/landing'
import { LuChevronRight, LuMenu, LuStar, LuX, SiGithub } from '@lib/icons'
import { useCallback, useEffect, useRef, useState } from 'react'
import { NAV_SECTIONS, projectLinks } from '../../content/landing'
import { siteName } from '../../content/site'
import { useI18n } from '../../contexts/I18nContext'
import { useGithubMeta } from '../../services/githubMeta'
import { useActiveSection } from './hooks'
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
  const active = useActiveSection(NAV_SECTIONS)
  const { stars } = useGithubMeta()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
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

  const starsLabel =
    stars !== null ? format(nav.stars, { count: stars }) : nav.github

  return (
    <header className="lp-header">
      <a className="lp-skip" href="#main-content">
        {nav.skipToContent}
      </a>

      <nav className="lp-nav" aria-label={nav.label}>
        <a
          className="lp-nav__brand"
          href="#top"
          onClick={(event) => handleAnchorClick(event, 'top', closeMenu)}
          aria-label={`${siteName} · ${nav.backToTop}`}
        >
          <img src="/logo.webp" alt="" width={30} height={30} decoding="async" />
          <span className="lp-nav__brand-name">{siteName}</span>
        </a>

        <ul className="lp-nav__links">
          {NAV_SECTIONS.map((id: NavSectionId) => (
            <li key={id}>
              <a
                className="lp-nav__link"
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                onClick={(event) => handleAnchorClick(event, id)}
              >
                {nav[id]}
              </a>
            </li>
          ))}
        </ul>

        <span className="lp-nav__divider" aria-hidden="true" />

        <a
          className="lp-nav__icon-btn lp-nav__github"
          href={projectLinks.repo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={starsLabel}
          title={starsLabel}
        >
          <SiGithub aria-hidden="true" />
          {stars !== null && (
            <span className="lp-nav__stars" aria-hidden="true">
              <LuStar />
              {formatStars(stars, locale)}
            </span>
          )}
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
          {menuOpen ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
        </button>
      </nav>

      {menuOpen && (
        <div id="lp-menu" ref={menuRef} className="lp-menu">
          <ul>
            {NAV_SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={(event) => handleAnchorClick(event, id, closeMenu)}
                >
                  {nav[id]}
                  <LuChevronRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="lp-menu__sep" />
          <a
            className="lp-menu__repo"
            href={projectLinks.repo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            <span>
              <SiGithub aria-hidden="true" />
              {nav.github}
            </span>
            {stars !== null && (
              <span className="lp-nav__stars">
                <LuStar aria-hidden="true" />
                {formatStars(stars, locale)}
              </span>
            )}
          </a>
        </div>
      )}
    </header>
  )
}
