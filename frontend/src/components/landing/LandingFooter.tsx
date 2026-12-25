/**
 * 页脚：和首屏首尾呼应
 *
 * 她眨着一只眼站在手写站名前面（farewell.webp，由播放器导出的静帧），左边一句口号和部署按钮，右边是文档与资源，
 * 最底下一行放版权、语言与外观。板块导航在页头，社群入口就在上一屏，这里不再重复。
 */

import { LuArrowUp } from '@lib/icons'
import { deploymentLinks } from '../../content/deployment'
import { projectLinks } from '../../content/landing'
import { footerConfig, siteName } from '../../content/site'
import { useI18n } from '../../contexts/I18nContext'
import { FooterPreferences } from './FooterPreferences'
import { handleAnchorClick } from './scroll'

export function LandingFooter() {
  const { t, format } = useI18n()
  const { community, copyright, footer, hero, slogan } = t.site

  const external = { target: '_blank', rel: 'noopener noreferrer' } as const
  const resources = [
    { href: projectLinks.docs, label: community.docs },
    { href: projectLinks.quickstart, label: community.quickstart },
    { href: projectLinks.releases, label: footer.releases },
    { href: projectLinks.tappStore, label: community.tappStore },
    { href: deploymentLinks.generator, label: footer.generatorSource },
    { href: projectLinks.issues, label: community.issues },
  ]

  return (
    <footer className="lp-footer">
      <div className="lp-container">
        <div className="lp-footer__top">
          <div className="lp-footer__closing">
            <p className="lp-footer__slogan">{slogan}</p>
            <a
              href="#deploy"
              className="lp-btn lp-btn--primary"
              onClick={(event) => handleAnchorClick(event, 'deploy')}
            >
              {hero.primaryCta}
              <LuArrowUp aria-hidden="true" />
            </a>
          </div>

          <nav className="lp-footer__links" aria-label={community.resourcesLabel}>
            <ul>
              {resources.map((link) => (
                <li key={link.href}>
                  <a href={link.href} {...external}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="lp-footer__stage" aria-hidden="true">
          <img
            src="/figure/farewell.webp"
            alt=""
            width={937}
            height={1250}
            loading="lazy"
            decoding="async"
          />
          <p>{siteName}</p>
        </div>

        <div className="lp-footer__bottom">
          <div className="lp-footer__legal">
            <span>{format(copyright, { year: new Date().getFullYear() })}</span>
            <a href={projectLinks.license} {...external}>{footer.license}</a>
            {footerConfig.icp && (
              <a href="https://beian.miit.gov.cn/" {...external}>{footerConfig.icp}</a>
            )}
            {footerConfig.gongan && (
              <a href="http://www.beian.gov.cn/" {...external}>{footerConfig.gongan}</a>
            )}
          </div>
          <FooterPreferences />
        </div>
      </div>
    </footer>
  )
}
