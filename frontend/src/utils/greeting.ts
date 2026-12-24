import type { TranslationKeys } from '../i18n'

/** 按现在几点挑一句问候 */
export function getGreeting(t: TranslationKeys['greeting']): string {
  const hour = new Date().getHours()
  if (hour >= 5 && hour < 8) return t.morning
  if (hour >= 8 && hour < 11) return t.forenoon
  if (hour >= 11 && hour < 13) return t.noon
  if (hour >= 13 && hour < 17) return t.afternoon
  if (hour >= 17 && hour < 19) return t.dusk
  if (hour >= 19 && hour < 22) return t.evening
  return t.night
}
