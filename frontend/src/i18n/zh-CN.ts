import type { TranslationKeys } from './index'
import { zhSite } from './site/zh-CN'

export const zhCN: TranslationKeys = {
  common: {
    close: '关闭',
  },
  greeting: {
    morning: '早上好',
    forenoon: '上午好',
    noon: '中午好',
    afternoon: '下午好',
    dusk: '傍晚好',
    evening: '晚上好',
    night: '夜深了',
  },
  preferences: {
    language: '语言',
    appearance: '外观',
    light: '浅色',
    dark: '深色',
    auto: '自动',
  },
  surfaces: {
    glass: '玻璃',
    liquid: '流体',
    solid: '纯色',
    flat: '轻盈',
    outline: '描边',
  },
  site: zhSite,
}
