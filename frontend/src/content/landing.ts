/**
 * 官网落地页结构 —— 板块顺序、图标、链接、演示素材
 *
 * 文案全部来自 i18n（src/i18n/site/*）；这里只放与语言无关的结构。
 * 演示素材由 `pnpm sync:showcase` 从主仓库 docs/assets/readme 同步到 public/showcase。
 */

import type { LucideIcon } from 'lucide-react'
import type { IconType } from 'react-icons'
import type { Locale } from '../i18n'
import type { CapabilityId, PlatformGroupId, PlatformId, ShowcaseId } from '../i18n/site/types'
import {
  BangumiIcon,
  FaXbox,
  LuBlocks,
  LuBot,
  LuChartColumnBig,
  LuEye,
  LuHistory,
  LuKeyRound,
  LuLanguages,
  LuLayoutDashboard,
  LuLibraryBig,
  LuMemoryStick,
  LuMessagesSquare,
  LuPalette,
  LuPenLine,
  LuRocket,
  LuScanFace,
  LuServer,
  LuStore,
  LuUsers,
  LuWaypoints,
  SiBilibili,
  SiDiscord,
  SiGithub,
  SiMyanimelist,
  SiNeteasecloudmusic,
  SiPlaystation,
  SiSteam,
  SiX,
  SiYoutube,
} from '@lib/icons'
import storeApps from './tapps.json'

// ============================================================================
// 链接
// ============================================================================

const REPO_URL = 'https://github.com/Myriad-You/Myriad'

export const projectLinks = {
  repo: REPO_URL,
  releases: `${REPO_URL}/releases`,
  issues: `${REPO_URL}/issues`,
  /** HEAD 跟随主仓库默认分支 */
  docs: `${REPO_URL}/blob/HEAD/docs/INDEX.md`,
  quickstart: `${REPO_URL}/blob/HEAD/docs/QUICKSTART.md`,
  license: `${REPO_URL}/blob/HEAD/LICENSE`,
  tappStore: 'https://github.com/Myriad-You/tapp-store',
} as const

/**
 * 主仓库的贡献者，按提交数排序（取自 GitHub 的 contributors 页，不含编码助手）
 * id 用来取头像，改名也不会失效；有新人合入后在这里加一行
 */
export const contributors: readonly { login: string, id: number }[] = [
  { login: 'mirai-mamori', id: 61381142 },
  { login: 'leaphy-dev', id: 69081090 },
  { login: 'Shiroiame-Kusu', id: 42903464 },
  { login: 'feichuans', id: 72015001 },
  { login: 'bymoye', id: 27877470 },
  { login: 'WRXinYue', id: 94453358 },
  { login: 'Lossalt', id: 107666363 },
  { login: 'Henglie', id: 90338155 },
  { login: 'xingjianya-86', id: 176268822 },
  { login: 'TIANLI0', id: 52097638 },
  { login: 'nicocatxzc', id: 114812330 },
  { login: 'meng-luo', id: 79274361 },
  { login: 'EchoOtaku', id: 251955271 },
]

export const communityLinks = {
  discord: 'https://discord.gg/Jr5HccgxyD',
  x: 'https://x.com/myriadyou',
  telegram: 'https://t.me/myriadyou',
  qqGroup: '784229925',
} as const

/**
 * GitHub 不可达或限流时展示的已知正式版本与 Star 数，发版后顺手更新即可。
 */
export const releaseFallback = {
  version: 'v0.9.0',
  stars: 143,
} as const

// ============================================================================
// 页内导航
// ============================================================================

export const NAV_SECTIONS = [
  'showcase',
  'platforms',
  'apps',
  'design',
  'deploy',
  'community',
] as const

export type NavSectionId = (typeof NAV_SECTIONS)[number]

export const NAV_SECTION_ICONS: Record<NavSectionId, LucideIcon> = {
  showcase: LuLayoutDashboard,
  platforms: LuBlocks,
  apps: LuStore,
  design: LuPalette,
  deploy: LuRocket,
  community: LuMessagesSquare,
}

// ============================================================================
// 产品巡览（真实录屏）
// ============================================================================

type ShowcaseTheme = 'light' | 'dark'

export interface ShowcaseEntry {
  id: ShowcaseId
  icon: LucideIcon
  /** 录屏原始尺寸，用于占位比例 */
  width: number
  height: number
  /** 上游录制了哪些主题（博客只有浅色） */
  themes: readonly ShowcaseTheme[]
}

const BOTH_THEMES = ['light', 'dark'] as const

export const SHOWCASE: readonly ShowcaseEntry[] = [
  { id: 'home', icon: LuLayoutDashboard, width: 1100, height: 688, themes: BOTH_THEMES },
  { id: 'chat', icon: LuMessagesSquare, width: 600, height: 550, themes: BOTH_THEMES },
  { id: 'face', icon: LuScanFace, width: 600, height: 392, themes: BOTH_THEMES },
  { id: 'report', icon: LuChartColumnBig, width: 800, height: 500, themes: BOTH_THEMES },
  { id: 'library', icon: LuLibraryBig, width: 720, height: 450, themes: BOTH_THEMES },
  { id: 'tapp', icon: LuBlocks, width: 800, height: 500, themes: BOTH_THEMES },
  { id: 'blog', icon: LuPenLine, width: 800, height: 500, themes: ['light'] },
]

const MEDIA_LANG: Record<Locale, 'zh' | 'en' | 'ja'> = {
  'zh-CN': 'zh',
  'en-US': 'en',
  'ja-JP': 'ja',
}

/** 按语言与明暗挑选录屏；没录暗色的条目回落到浅色 */
export function showcaseMedia(
  entry: ShowcaseEntry,
  locale: Locale,
  dark: boolean,
): { animated: string, still: string } {
  const theme: ShowcaseTheme =
    dark && entry.themes.includes('dark') ? 'dark' : 'light'
  const base = `/showcase/${entry.id}-${MEDIA_LANG[locale]}-${theme}`
  return { animated: `${base}.webp`, still: `${base}-still.webp` }
}

// ============================================================================
// 平台
// ============================================================================

export interface PlatformEntry {
  id: PlatformId
  icon: IconType
  /** 品牌色（浅色背景） */
  color: string
  /** 暗色背景下的品牌色（黑色系标志需要反白） */
  darkColor?: string
}

export const PLATFORMS: readonly PlatformEntry[] = [
  { id: 'github', icon: SiGithub, color: '#181717', darkColor: '#f0f6fc' },
  { id: 'steam', icon: SiSteam, color: '#1b2838', darkColor: '#c7d5e0' },
  { id: 'youtube', icon: SiYoutube, color: '#ff0000' },
  { id: 'discord', icon: SiDiscord, color: '#5865f2', darkColor: '#8891f7' },
  { id: 'myanimelist', icon: SiMyanimelist, color: '#2e51a2', darkColor: '#7b98e0' },
  { id: 'playstation', icon: SiPlaystation, color: '#0070d1', darkColor: '#3d9bf0' },
  { id: 'bilibili', icon: SiBilibili, color: '#fb7299' },
  { id: 'netease', icon: SiNeteasecloudmusic, color: '#d43c33', darkColor: '#ef5b52' },
  { id: 'bangumi', icon: BangumiIcon, color: '#f09199' },
  { id: 'x', icon: SiX, color: '#000000', darkColor: '#ffffff' },
  { id: 'xbox', icon: FaXbox, color: '#107c10', darkColor: '#52b043' },
]

/** 平台板块的分组；每组不超过 4 个，桌面上正好一行 */
export const PLATFORM_GROUPS: readonly {
  id: PlatformGroupId
  platforms: readonly PlatformId[]
}[] = [
  { id: 'played', platforms: ['steam', 'playstation', 'xbox'] },
  { id: 'watched', platforms: ['bilibili', 'bangumi', 'myanimelist', 'netease'] },
  { id: 'present', platforms: ['github', 'youtube', 'x', 'discord'] },
]

// ============================================================================
// 应用（Tapp 商店）
// ============================================================================

/** 商店里的一个应用；tapps.json 由 `pnpm sync:tapps` 生成 */
export interface StoreApp {
  id: string
  name: { zh: string, en?: string, ja?: string }
  author: string
  color?: string
  /** 没有矢量图标的应用用一个字符代替 */
  glyph?: string
  /** 有截图的语言；只有会随机展示的应用才有 */
  shots?: string[]
}

export const STORE_APPS: readonly StoreApp[] = storeApps
export const FEATURED_APPS = STORE_APPS.filter((app) => app.shots)

/** 应用没有这种语言时显示中文，与商店一致 */
export function appName({ name }: StoreApp, locale: Locale): string {
  return name[MEDIA_LANG[locale]] ?? name.zh
}

export function appShot({ id, shots }: StoreApp, locale: Locale): string {
  const lang = MEDIA_LANG[locale]
  return `/tapps/${id}-${shots?.includes(lang) ? lang : 'zh'}.webp`
}

export function appIcon({ id, glyph }: StoreApp): string | undefined {
  return glyph ? undefined : `/tapps/icons/${id}.svg`
}

/** 「自己做一个 Tapp」下面的入口：各自翻到开发教程的那一节 */
export const TAPP_GUIDE_TOPICS = ['widget', 'api', 'design', 'publish'] as const

// ============================================================================
// 更多能力（便当格）
// ============================================================================

export interface CapabilityEntry {
  id: CapabilityId
  icon: LucideIcon
}

export const CAPABILITIES: readonly CapabilityEntry[] = [
  { id: 'selfHosted', icon: LuServer },
  { id: 'work', icon: LuBot },
  { id: 'groups', icon: LuUsers },
  { id: 'federation', icon: LuWaypoints },
  { id: 'visibility', icon: LuEye },
  { id: 'accounts', icon: LuKeyRound },
  { id: 'languages', icon: LuLanguages },
  { id: 'updates', icon: LuHistory },
  { id: 'lowMemory', icon: LuMemoryStick },
]
