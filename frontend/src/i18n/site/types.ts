/**
 * 官网落地页文案的类型
 *
 * 结构（板块顺序、图标、链接、素材路径）在 content/landing.ts；
 * 这里只描述三种语言共用的文案形状。各语言的取值见同目录 zh-CN / en-US / ja-JP。
 */

import type { DeploymentGuideContent } from '../../content/deployment'
import type { TAPP_GUIDE_TOPICS } from '../../content/landing'
import type { StoreCategory } from '../../services/tappStore'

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

/** 有截图、会随机展示的应用，与 scripts/sync-tapps.mjs 的 FEATURED 对应 */
export type FeaturedAppId =
  | 'cn.echootaku.railway-studio'
  | 'com.myriad.doudizhu'
  | 'com.myriad.music-player'
  | 'cn.echootaku.days'
  | 'cn.astelysin.signature-board'
  | 'cn.echootaku.gomoku'
  | 'cn.echootaku.footprint-earth'
  | 'cn.echootaku.persona-stickers'
  | 'cn.xciy.rsshub-radar'
  | 'com.myriad.aro'
  | 'com.myriad.quick-notes'
  | 'io.github.xingjianya-86.linknav'

/** 玩过的 / 看过听过的 / 常待的地方 */
export type PlatformGroupId = 'played' | 'watched' | 'present'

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

/** 板块标题区；kicker 是板块的短名，用在页脚与首屏引导 */
export interface SiteSectionHeading {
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
  copyright: string

  nav: {
    label: string
    showcase: string
    platforms: string
    apps: string
    design: string
    deploy: string
    community: string
    menu: string
    closeMenu: string
    backToTop: string
    /** GitHub Star 数的读屏文案，{count} 为数字 */
    stars: string
    skipToContent: string
  }

  hero: {
    title: string
    lead: string
    /** 首屏角色的替代文本 */
    figureAlt: string
    /** 她身后那面小组件墙的演示内容（虚构） */
    widgets: {
      greeting: string
      date: string
      weather: string
      city: string
      animeFirst: string
      animeSecond: string
      repo: string
      recent: string
      played: string
      added: string
      friend: string
      friendNote: string
      devLevel: string
      commits: string
      repos: string
    }
    primaryCta: string
    secondaryCta: string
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
    groups: Record<PlatformGroupId, string>
  }

  apps: SiteSectionHeading & {
    items: Record<FeaturedAppId, string>
    moreTitle: string
    openStore: string
    makeTitle: string
    makeBody: string
    openGuide: string
    /** 开发教程窗口的标题 */
    guideTitle: string
    topics: Record<(typeof TAPP_GUIDE_TOPICS)[number], string>
  }

  /** 商店窗口：用词与 Myriad 里的商店一致 */
  store: {
    title: string
    search: string
    clearSearch: string
    library: string
    browse: string
    discover: string
    all: string
    seeAll: string
    refresh: string
    categoryLabel: string
    categories: Record<StoreCategory, string>
    featured: string
    featuredEyebrow: string
    latest: string
    /** {time} 是「3 天前」这样的相对时间 */
    updatedAgo: string
    sortLabel: string
    sortByName: string
    sortByDate: string
    empty: string
    back: string
    official: string
    homepage: string
    repository: string
    install: string
    /** 官网里点「安装」时的提示 */
    installHint: string
    facts: Record<'languages' | 'author' | 'version' | 'size' | 'updated' | 'source' | 'license', string>
    sourceName: string
    noPreview: string
    about: string
    permissions: string
    noPermissions: string
    levels: Record<'privileged' | 'elevated' | 'basic', string>
    info: string
    loading: string
    loadError: string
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
    /** 教程里的代码块：有命令也有整个文件 */
    copyBlock: string
    copied: string
    copyFailed: string
    /** {version} / {date} */
    verified: string
    guide: DeploymentGuideContent
  }

  community: SiteSectionHeading & {
    github: { action: string }
    contributors: { title: string, join: string }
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
    releases: string
    generatorSource: string
    license: string
  }

  configGenerator: {
    title: string
    loading: string
    loadError: string
    retry: string
    source: string
    loadedVersion: string
  }
}
