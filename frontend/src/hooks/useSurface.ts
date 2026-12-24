/**
 * 全站卡片的质感：写在 html[data-surface] 上，theme.css 据此切换 --surface-* 令牌
 *
 * 默认的玻璃不写属性。只在当前页面里有效，刷新后回到默认。
 */

import { useSyncExternalStore } from 'react'

export type Surface = 'glass' | 'liquid' | 'solid' | 'flat' | 'outline'

export const SURFACES: readonly Surface[] = ['glass', 'liquid', 'solid', 'flat', 'outline']

let current: Surface = 'glass'
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function setSurface(surface: Surface): void {
  current = surface
  const { dataset } = document.documentElement
  if (surface === 'glass') delete dataset.surface
  else dataset.surface = surface
  listeners.forEach((listener) => listener())
}

export function useSurface(): Surface {
  return useSyncExternalStore(subscribe, () => current)
}
