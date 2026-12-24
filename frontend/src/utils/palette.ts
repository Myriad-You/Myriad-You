/** theme.css 里的五个主题色，整站固定不变，需要具体色值时从这里读 */

export const PALETTE_KEYS = ['primary', 'secondary', 'accent', 'light', 'dark'] as const
export type PaletteKey = (typeof PALETTE_KEYS)[number]

export function readThemeColor(key: PaletteKey): string {
  return getComputedStyle(document.documentElement).getPropertyValue(`--color-${key}`).trim()
}
