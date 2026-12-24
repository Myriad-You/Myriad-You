/**
 * 外观偏好：浅色 / 深色 / 跟随系统
 *
 * 存在 localStorage.theme；跟随系统时的实时切换由 index.astro 的主题脚本负责。
 */

import { switchAppearance } from './appearanceTransition'

export const THEME_PREFERENCES = ['light', 'dark', 'auto'] as const
export type ThemePreference = (typeof THEME_PREFERENCES)[number]

export function getThemePreference(): ThemePreference {
  if (typeof localStorage === 'undefined') return 'auto'
  const stored = localStorage.getItem('theme')
  return stored === 'light' || stored === 'dark' ? stored : 'auto'
}

/** 应用主题 class 并同步 meta theme-color */
function applyThemeClass(dark: boolean) {
  const html = document.documentElement
  html.classList.toggle('dark', dark)
  html.classList.toggle('light', !dark)

  const primaryColor =
    getComputedStyle(html).getPropertyValue('--color-primary').trim() || '#94a3b8'
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', primaryColor)
}

export function setThemePreference(preference: ThemePreference) {
  localStorage.setItem('theme', preference)
  const dark =
    preference === 'auto'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : preference === 'dark'
  // 「跟随系统」与当前明暗一致时画面没有变化，不必叠化
  if (dark !== document.documentElement.classList.contains('dark')) {
    switchAppearance(() => applyThemeClass(dark))
  }
}
