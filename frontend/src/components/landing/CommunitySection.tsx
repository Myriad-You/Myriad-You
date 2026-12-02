/**
 * 社区 —— GitHub 大卡 + 四个社群入口 + 文档资源
 */

import type { CSSProperties } from 'react'
import type { IconType } from 'react-icons'
import {
  LuArrowUpRight,
  LuCheck,
  LuCopy,
  LuScale,
  LuStar,
  LuTag,
  SiDiscord,
  SiGithub,
  SiQq,
  SiTelegram,
  SiX,
} from '@lib/icons'
import { useEffect, useRef, useState } from 'react'
import { deploymentLinks } from '../../content/deployment'
import { communityLinks, projectLinks } from '../../content/landing'
import { getHomeConfig } from '../../content/site'
import { useI18n } from '../../contexts/I18nContext'
import { useGithubMeta } from '../../services/githubMeta'
import { showError } from '../../utils/toastManager'
import { Reveal } from './Reveal'
import { LandingSection, SectionHeading } from './Section'

interface Brand {
  icon: IconType
  /** 图标底色 / 图标色；暗色主题可单独指定 */
  bg: string
  ink: string
  darkBg?: string
  darkInk?: string
}

const BRANDS = {
  github: { icon: SiGithub, bg: '#181717', ink: '#ffffff', darkBg: '#f0f6fc', darkInk: '#0d1117' },
  discord: { icon: SiDiscord, bg: '#5865f2', ink: '#ffffff' },
  x: { icon: SiX, bg: '#000000', ink: '#ffffff', darkBg: '#ffffff', darkInk: '#000000' },
  telegram: { icon: SiTelegram, bg: '#26a5e4', ink: '#ffffff' },
  qq: { icon: SiQq, bg: '#12b7f5', ink: '#ffffff' },
} satisfies Record<string, Brand>

function brandStyle(brand: Brand): CSSProperties {
  return {
    '--lp-brand': brand.bg,
    '--lp-brand-ink': brand.ink,
    '--lp-brand-dark': brand.darkBg ?? brand.bg,
    '--lp-brand-ink-dark': brand.darkInk ?? brand.ink,
  } as CSSProperties
}

function BrandLogo({ brand }: { brand: Brand }) {
  const Icon = brand.icon
  return (
    <span className="lp-social__logo" style={brandStyle(brand)} aria-hidden="true">
      <Icon />
    </span>
  )
}

interface SocialCardProps {
  href: string
  brand: Brand
  title: string
  desc: string
  delay: number
}

function SocialCard({ href, brand, title, desc, delay }: SocialCardProps) {
  return (
    <Reveal delay={delay} className="h-full">
      <a
        className="lp-social lp-card-link glass"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        <BrandLogo brand={brand} />
        <div>
          <p className="lp-social__title">{title}</p>
          <p className="lp-social__desc">{desc}</p>
        </div>
        <span className="lp-social__foot">
          <span className="truncate">{new URL(href).host}</span>
          <LuArrowUpRight aria-hidden="true" />
        </span>
      </a>
    </Reveal>
  )
}

export function CommunitySection() {
  const { t, locale } = useI18n()
  const c = t.site.community
  const portrait = getHomeConfig(t).portrait
  const meta = useGithubMeta()
  const [qqCopied, setQqCopied] = useState(false)
  const copiedTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(copiedTimer.current), [])

  const copyQq = async () => {
    try {
      await navigator.clipboard.writeText(communityLinks.qqGroup)
      setQqCopied(true)
      window.clearTimeout(copiedTimer.current)
      copiedTimer.current = window.setTimeout(setQqCopied, 2000, false)
    } catch {
      showError(t.site.deploy.copyFailed)
    }
  }

  return (
    <LandingSection id="community">
      <SectionHeading id="community" heading={c} />

      <div className="lp-community">
        <Reveal className="lp-community__github h-full">
          <a
            className="lp-social lp-social--feature lp-card-link glass"
            href={projectLinks.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="lp-social__mascot"
              src={portrait}
              alt=""
              aria-hidden="true"
              width={240}
              height={240}
              loading="lazy"
              decoding="async"
            />
            <BrandLogo brand={BRANDS.github} />
            <div>
              <p className="lp-social__title">{c.github.title}</p>
              <p className="lp-social__desc">{c.github.desc}</p>
            </div>
            <div className="lp-repo-stats">
              {meta.stars !== null && (
                <span className="lp-chip">
                  <LuStar aria-hidden="true" />
                  {meta.stars.toLocaleString(locale)}
                </span>
              )}
              <span className="lp-chip">
                <LuTag aria-hidden="true" />
                {meta.version}
              </span>
              <span className="lp-chip">
                <LuScale aria-hidden="true" />
                AGPL-3.0
              </span>
            </div>
            <span className="lp-social__foot">
              <span>{c.github.action}</span>
              <LuArrowUpRight aria-hidden="true" />
            </span>
          </a>
        </Reveal>

        <SocialCard href={communityLinks.discord} brand={BRANDS.discord} title={c.discord.title} desc={c.discord.desc} delay={60} />
        <SocialCard href={communityLinks.x} brand={BRANDS.x} title={c.x.title} desc={c.x.desc} delay={120} />
        <SocialCard href={communityLinks.telegram} brand={BRANDS.telegram} title={c.telegram.title} desc={c.telegram.desc} delay={180} />

        <Reveal delay={240} className="h-full">
          <div className="lp-social glass">
            <BrandLogo brand={BRANDS.qq} />
            <div>
              <p className="lp-social__title">{c.qq.title}</p>
              <p className="lp-social__desc lp-social__number">{c.qq.desc}</p>
            </div>
            <button
              type="button"
              className="lp-chip lp-chip-btn self-start"
              onClick={copyQq}
              aria-live="polite"
            >
              {qqCopied ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
              {qqCopied ? c.qq.copied : c.qq.action}
            </button>
          </div>
        </Reveal>
      </div>

      <Reveal>
        <nav className="lp-resources" aria-label={c.resourcesLabel}>
          <span>{c.resourcesLabel}</span>
          <a className="lp-link" href={projectLinks.docs} target="_blank" rel="noopener noreferrer">{c.docs}</a>
          <a className="lp-link" href={projectLinks.quickstart} target="_blank" rel="noopener noreferrer">{c.quickstart}</a>
          <a className="lp-link" href={projectLinks.tappStore} target="_blank" rel="noopener noreferrer">{c.tappStore}</a>
          <a className="lp-link" href={deploymentLinks.generator} target="_blank" rel="noopener noreferrer">{t.site.footer.generatorSource}</a>
          <a className="lp-link" href={projectLinks.issues} target="_blank" rel="noopener noreferrer">{c.issues}</a>
        </nav>
      </Reveal>
    </LandingSection>
  )
}
