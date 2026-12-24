/** 当前是否深色：跟随 html 上的 dark 类，全站共用一个 MutationObserver */

import { useSyncExternalStore } from 'react'

const root = document.documentElement
const isDark = () => root.classList.contains('dark')

const listeners = new Set<() => void>()
const observer = new MutationObserver(() => listeners.forEach((listener) => listener()))

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) observer.disconnect()
  }
}

export function useThemeMode(): boolean {
  return useSyncExternalStore(subscribe, isDark)
}
