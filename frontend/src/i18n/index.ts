/**
 * 三种语言共用的文案形状，以及语言偏好的读取与保存
 *
 * 板块文案在 site/，安装教程在 deployment/。
 */

import type { Surface } from '../hooks/useSurface'
import type { SiteTranslations } from './site/types'

export type Locale = 'zh-CN' | 'en-US' | 'ja-JP'

export interface TranslationKeys {
  common: {
    close: string
  }
  /** 按时段的问候，时间划分见 utils/greeting.ts */
  greeting: {
    morning: string
    forenoon: string
    noon: string
    afternoon: string
    dusk: string
    evening: string
    night: string
  }
  /** 页脚的语言与外观开关 */
  preferences: {
    language: string
    appearance: string
    light: string
    dark: string
    auto: string
  }
  /** 卡片质感的名字 */
  surfaces: Record<Surface, string>
  site: SiteTranslations
}

/** 存过的选择优先，其次看浏览器语言，都不是就用英文 */
export function getDefaultLocale(): Locale {
  const saved = localStorage.getItem('locale')
  if (saved === 'zh-CN' || saved === 'en-US' || saved === 'ja-JP') return saved
  if (navigator.language.startsWith('zh')) return 'zh-CN'
  if (navigator.language.startsWith('ja')) return 'ja-JP'
  return 'en-US'
}

export function saveLocale(locale: Locale): void {
  localStorage.setItem('locale', locale)
}
