/**
 * 站点基础配置 —— 品牌、首屏名片、壁纸、页脚、发布倒计时
 *
 * 落地页的板块结构、图标与链接在 content/landing.ts；
 * 所有用户可见文案均来自 i18n（src/i18n/site/*），经 getSiteMeta(t) / getHomeConfig(t) 解析。
 */

import type { TranslationKeys } from '../i18n'

// ============================================================================
// 站点基本信息（品牌名不翻译）
// ============================================================================

export const siteName = 'Myriad'

/** 站点标语与描述（经 i18n 解析） */
export function getSiteMeta(t: TranslationKeys) {
  return {
    title: `${siteName} - ${t.site.slogan}`,
    slogan: t.site.slogan,
    description: t.site.description,
  } as const
}

// ============================================================================
// 首屏配置（花体标题 + 站长名片，经 i18n 解析）
// ============================================================================

export function getHomeConfig(t: TranslationKeys) {
  return {
    /** 花体大标题 */
    title: t.site.homeTitle,
    /** 名片 */
    userName: t.site.homeUserName,
    userBio: t.site.homeUserBio,
    /** 头像（public/ 下的静态资源） */
    avatar: '/avatar.webp',
    /** 角色立绘（由 raw/logo.webp 生成，见 scripts/optimize-icons.mjs） */
    portrait: '/logo.webp',
  } as const
}

// ============================================================================
// 壁纸配置（本地静态，不请求后端）
// ============================================================================

export const wallpaperConfig = {
  /** 壁纸路径（public/ 下的静态资源）；留空则只用纯色 + 渐变背景 */
  url: '/wallpaper.webp',
  /** 高斯模糊强度（px） */
  blur: 0,
  /** 壁纸加载失败 / 颜色提取失败时的兜底主色 */
  fallbackColor: '#94a3b8',
  /** Evocative 壁纸动效 */
  evocative: {
    parallax: true,
    dynamicBlur: false,
    ripple: false,
    fps: 30,
    rippleQuality: 0.85,
  },
} as const

// ============================================================================
// 页脚配置
// ============================================================================

export const footerConfig = {
  /** ICP 备案号（留空则不显示） */
  icp: '',
  /** 公安备案号（留空则不显示） */
  gongan: '',
} as const

// ============================================================================
// 发布倒计时
// 目标日期在未来时，首屏的发布格显示倒计时（CountdownWidget）；
// 过了目标日期则改为显示最新版本号。下一次发版前把日期改到发布时刻即可。
// ============================================================================

export const releaseConfig = {
  /** 发布目标日期（ISO 8601 字符串，含时区） */
  targetDate: '2026-10-01T00:00:00+08:00',
} as const
