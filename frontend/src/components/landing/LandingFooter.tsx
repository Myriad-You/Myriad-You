/**
 * 页脚 —— 品牌 + 三列链接 + 版权与备案，最后以花体签名收尾（呼应首屏大标题）
 */

import { deploymentLinks } from '../../content/deployment'
import { communityLinks, NAV_SECTIONS, projectLinks } from '../../content/landing'
import { footerConfig, getHomeConfig, siteName } from '../../content/site'
import { useI18n } from '../../contexts/I18nContext'
import { handleAnchorClick } from './scroll'

export function LandingFooter() {
  const { t, format } = useI18n()
  const site = t.site
  const f = site.footer
  const home = getHomeConfig(t)
  const copyright = format(site.copyright, { year: new Date().getFullYear() })

  const external = { target: '_blank', rel: 'noopener noreferrer' } as const

  return (
    <footer className="lp-footer">
      <div className="lp-container">
        <div className="lp-footer__panel glass">
          <div className="lp-footer__grid">
            <div>
              <div className="lp-footer__brand">
                <img src={home.portrait} alt="" width={44} height={44} loading="lazy" decoding="async" />
                <div>
                  <p className="lp-footer__name">{siteName}</p>
                  <p className="lp-footer__slogan">{site.slogan}</p>
                </div>
              </div>
              <p className="lp-footer__desc">{f.description}</p>
            </div>

            <nav aria-label={f.product}>
              <p className="lp-footer__heading">{f.product}</p>
              <ul className="lp-footer__links">
                {NAV_SECTIONS.map((id) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={(event) => handleAnchorClick(event, id)}>
                      {site[id].kicker}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={f.resources}>
              <p className="lp-footer__heading">{f.resources}</p>
              <ul className="lp-footer__links">
                <li><a href={projectLinks.docs} {...external}>{site.community.docs}</a></li>
                <li><a href={projectLinks.quickstart} {...external}>{site.community.quickstart}</a></li>
                <li><a href={projectLinks.releases} {...external}>{f.releases}</a></li>
                <li><a href={projectLinks.tappStore} {...external}>{site.community.tappStore}</a></li>
                <li><a href={deploymentLinks.generator} {...external}>{f.generatorSource}</a></li>
              </ul>
            </nav>

            <nav aria-label={f.community}>
              <p className="lp-footer__heading">{f.community}</p>
              <ul className="lp-footer__links">
                <li><a href={projectLinks.repo} {...external}>GitHub</a></li>
                <li><a href={communityLinks.discord} {...external}>Discord</a></li>
                <li><a href={communityLinks.x} {...external}>X</a></li>
                <li><a href={communityLinks.telegram} {...external}>Telegram</a></li>
                <li><a href={projectLinks.issues} {...external}>{site.community.issues}</a></li>
              </ul>
            </nav>
          </div>

          <div className="lp-footer__bottom">
            <span>{copyright}</span>
            <div className="lp-footer__legal">
              <a href={projectLinks.license} {...external}>{f.license}</a>
              {footerConfig.icp && (
                <a href="https://beian.miit.gov.cn/" {...external}>{footerConfig.icp}</a>
              )}
              {footerConfig.gongan && (
                <a href="http://www.beian.gov.cn/" {...external}>{footerConfig.gongan}</a>
              )}
            </div>
          </div>
        </div>

        <p className="lp-footer__signature" aria-hidden="true">
          {home.title}
        </p>
      </div>
    </footer>
  )
}
