import type { TranslationKeys } from './index'
import { enSite } from './site/en-US'

export const enUS: TranslationKeys = {
  common: {
    close: 'Close',
  },
  greeting: {
    morning: 'Good morning',
    forenoon: 'Good morning',
    noon: 'Good noon',
    afternoon: 'Good afternoon',
    dusk: 'Good evening',
    evening: 'Good evening',
    night: 'Good night',
  },
  preferences: {
    language: 'Language',
    appearance: 'Appearance',
    light: 'Light',
    dark: 'Dark',
    auto: 'Auto',
  },
  surfaces: {
    glass: 'Glass',
    liquid: 'Liquid',
    solid: 'Solid',
    flat: 'Airy',
    outline: 'Outline',
  },
  site: enSite,
}
