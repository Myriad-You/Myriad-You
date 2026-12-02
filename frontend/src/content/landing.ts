/**
 * 官网落地页结构 —— 板块顺序、图标、链接、演示素材
 *
 * 文案全部来自 i18n（src/i18n/site/*）；这里只放与语言无关的结构。
 * 演示素材由 `pnpm sync:showcase` 从主仓库 docs/assets/readme 同步到 public/showcase。
 */

import type { LucideIcon } from 'lucide-react'
import type { IconType } from 'react-icons'
import type { Locale } from '../i18n'
import type { CapabilityId, PlatformId, ShowcaseId } from '../i18n/site/types'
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

// ============================================================================
// 链接
// ============================================================================

export const REPO_URL = 'https://github.com/Myriad-You/Myriad'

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

export const communityLinks = {
  discord: 'https://discord.gg/Jr5HccgxyD',
  x: 'https://x.com/myriadyou',
  telegram: 'https://t.me/myriadyou',
  qqGroup: '784229925',
} as const

/**
 * GitHub 不可达时首屏展示的已知正式版本。
 * 它不会被称为「最新」（见 hero.releaseKnownLabel），发版后顺手更新即可。
 */
export const releaseFallback = {
  version: 'v0.9.0',
  publishedAt: '2026-11-26T07:46:42Z',
} as const

// ============================================================================
// 页内导航
// ============================================================================

export const NAV_SECTIONS = [
  'showcase',
  'platforms',
  'design',
  'deploy',
  'community',
] as const

export type NavSectionId = (typeof NAV_SECTIONS)[number]

export const NAV_SECTION_ICONS: Record<NavSectionId, LucideIcon> = {
  showcase: LuLayoutDashboard,
  platforms: LuWaypoints,
  design: LuPalette,
  deploy: LuRocket,
  community: LuUsers,
}

/** 所有可滚动到的锚点（导航之外还有能力板块） */
export type LandingSectionId = NavSectionId | 'capabilities'

// ============================================================================
// 产品巡览（真实录屏）
// ============================================================================

export type ShowcaseTheme = 'light' | 'dark'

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

const MEDIA_LANG: Record<Locale, string> = {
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

// ============================================================================
// 更多能力（便当格）
// ============================================================================

export interface CapabilityEntry {
  id: CapabilityId
  icon: LucideIcon
  /** 大格：占两列 */
  wide?: boolean
}

export const CAPABILITIES: readonly CapabilityEntry[] = [
  { id: 'selfHosted', icon: LuServer, wide: true },
  { id: 'work', icon: LuBot },
  { id: 'groups', icon: LuUsers },
  { id: 'federation', icon: LuWaypoints },
  { id: 'visibility', icon: LuEye, wide: true },
  { id: 'accounts', icon: LuKeyRound },
  { id: 'languages', icon: LuLanguages },
  { id: 'updates', icon: LuHistory },
  { id: 'lowMemory', icon: LuMemoryStick, wide: true },
]
