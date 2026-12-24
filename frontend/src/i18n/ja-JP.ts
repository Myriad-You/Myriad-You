import type { TranslationKeys } from './index'
import { jaSite } from './site/ja-JP'

export const jaJP: TranslationKeys = {
  common: {
    close: '閉じる',
  },
  greeting: {
    morning: 'おはようございます',
    forenoon: 'おはようございます',
    noon: 'こんにちは',
    afternoon: 'こんにちは',
    dusk: 'こんばんは',
    evening: 'こんばんは',
    night: 'おやすみなさい',
  },
  preferences: {
    language: '言語',
    appearance: '外観',
    light: 'ライト',
    dark: 'ダーク',
    auto: '自動',
  },
  surfaces: {
    glass: 'ガラス',
    liquid: 'リキッド',
    solid: 'ソリッド',
    flat: 'ライト',
    outline: 'アウトライン',
  },
  site: jaSite,
}
