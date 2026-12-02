/**
 * 官网落地页文案的类型
 *
 * 结构（板块顺序、图标、链接、素材路径）在 content/landing.ts；
 * 这里只描述三种语言共用的文案形状。各语言的取值见同目录 zh-CN / en-US / ja-JP。
 */

import type { DeploymentGuideContent } from '../../content/deployment'

export type ShowcaseId =
  | 'home'
  | 'chat'
  | 'face'
  | 'report'
  | 'library'
  | 'tapp'
  | 'blog'

export type PlatformId =
  | 'github'
  | 'steam'
  | 'youtube'
  | 'discord'
  | 'myanimelist'
  | 'playstation'
  | 'bilibili'
  | 'netease'
  | 'bangumi'
  | 'x'
  | 'xbox'

export type CapabilityId =
  | 'selfHosted'
  | 'work'
  | 'groups'
  | 'federation'
  | 'visibility'
  | 'accounts'
  | 'languages'
  | 'updates'
  | 'lowMemory'

export interface SiteTitledText {
  title: string
  body: string
}

/** 板块标题区：花体装饰词 + 小标签 + 标题 + 导语 */
export interface SiteSectionHeading {
  /** 花体装饰词（拉丁文，仅装饰，读屏忽略） */
  script: string
  kicker: string
  title: string
  lead: string
}

export interface SiteShowcaseItem {
  title: string
  summary: string
  points: string[]
  /** 演示动图的替代文本 */
  alt: string
}

export interface SitePlatformItem {
  name: string
  data: string
}

export interface SiteTranslations {
  slogan: string
  description: string
  /** 首屏花体大标题 */
  homeTitle: string
  homeUserName: string
  homeUserBio: string
  copyright: string

  nav: {
    label: string
    showcase: string
    platforms: string
    design: string
    deploy: string
    community: string
    menu: string
    closeMenu: string
    backToTop: string
    github: string
    /** GitHub Star 数的读屏文案，{count} 为数字 */
    stars: string
    skipToContent: string
  }

  hero: {
    badge: string
    title: string
    lead: string
    primaryCta: string
    secondaryCta: string
    persona: {
      name: string
      role: string
      /** 气泡里轮播的台词 */
      lines: string[]
    }
    platformsTitle: string
    platformsCaption: string
    /** 实时取到最新发布时的标签 */
    releaseLatestLabel: string
    /** 离线兜底版本的标签（不声称「最新」） */
    releaseKnownLabel: string
    deployerTitle: string
    deployerSummary: string
    deployerAction: string
  }

  showcase: SiteSectionHeading & {
    note: string
    tabsLabel: string
    pause: string
    play: string
    items: Record<ShowcaseId, SiteShowcaseItem>
  }

  platforms: SiteSectionHeading & {
    items: Record<PlatformId, SitePlatformItem>
    flowStore: string
    flowOutputs: [string, string, string]
  }

  design: SiteSectionHeading & {
    surfaceLabel: string
    surfaceHint: string
    liquidNote: string
    paletteLabel: string
    palette: {
      primary: string
      secondary: string
      accent: string
      light: string
      dark: string
    }
    points: string[]
    previewLabel: string
  }

  capabilities: SiteSectionHeading & {
    items: Record<CapabilityId, SiteTitledText>
  }

  deploy: SiteSectionHeading & {
    steps: [SiteTitledText, SiteTitledText, SiteTitledText]
    openGenerator: string
    openGuide: string
    guideTitle: string
    releases: string
    panelsLabel: string
    panels: string[]
    cliTitle: string
    cliCaption: string
    /** 命令块里的注释行（以 # 开头） */
    cliComment: string
    copy: string
    copied: string
    copyFailed: string
    /** {version} / {date} */
    verified: string
    guide: DeploymentGuideContent
  }

  community: SiteSectionHeading & {
    github: { title: string, desc: string, action: string }
    discord: { title: string, desc: string }
    x: { title: string, desc: string }
    telegram: { title: string, desc: string }
    qq: { title: string, desc: string, action: string, copied: string }
    resourcesLabel: string
    docs: string
    quickstart: string
    tappStore: string
    issues: string
  }

  footer: {
    description: string
    product: string
    resources: string
    community: string
    releases: string
    generatorSource: string
    license: string
  }

  configGenerator: {
    title: string
    summary: string
    p1: string
    loading: string
    loadError: string
    retry: string
    source: string
    loadedVersion: string
  }
}
