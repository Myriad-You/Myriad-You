/**
 * 站点基础配置：品牌名与页脚备案号
 *
 * 落地页的板块结构、图标与链接在 content/landing.ts，文案在 src/i18n/site。
 */

import type { TranslationKeys } from '../i18n'

/** 品牌名不翻译 */
export const siteName = 'Myriad'

export function getSiteMeta(t: TranslationKeys) {
  return {
    title: `${siteName} - ${t.site.slogan}`,
    description: t.site.description,
  }
}

export const footerConfig = {
  /** ICP 备案号（留空则不显示） */
  icp: '',
  /** 公安备案号（留空则不显示） */
  gongan: '',
} as const
