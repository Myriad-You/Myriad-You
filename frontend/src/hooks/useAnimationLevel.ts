/**
 * 动效档位：standard / light / exlight
 *
 * - 系统开启「减少动态效果」→ 一律 exlight
 * - 硬件达标（见 deviceHardwareTier）：默认 standard，低档 light；不达标：默认 light，低档 exlight
 * - 低档来自本地存储的偏好，或空闲时采样发现帧率很差（见 animationAutoAdapt）
 *
 * 档位写在 html[data-perf-mode] 上，毛玻璃等视觉降级由 performance.css 负责。
 * 模块加载时就写入，首屏不会先按高档画一遍。
 */

import { useSyncExternalStore } from 'react'
import { getStoredAutoWantHigh, startAutoFrameAdapt } from '../utils/animationAutoAdapt'
import { detectAppleSilicon, isHighHardware } from '../utils/deviceHardwareTier'

export type AnimationLevel = 'exlight' | 'light' | 'standard'

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

function readPreference(): string | null {
  try {
    return localStorage.getItem('animation-preference')
  } catch {
    return null
  }
}

const preference = readPreference()
const isManual = preference === 'light' || preference === 'standard'

function resolveLevel(): AnimationLevel {
  if (reducedMotion.matches) return 'exlight'
  const wantHigh = isManual ? preference === 'standard' : getStoredAutoWantHigh()
  if (isHighHardware()) return wantHigh ? 'standard' : 'light'
  return wantHigh ? 'light' : 'exlight'
}

let level = resolveLevel()
document.documentElement.dataset.perfMode = level

const listeners = new Set<() => void>()

function refresh() {
  const next = resolveLevel()
  if (next === level) return
  level = next
  document.documentElement.dataset.perfMode = level
  listeners.forEach((listener) => listener())
}

function sampleFrames() {
  if (!isManual && !reducedMotion.matches) startAutoFrameAdapt(refresh)
}

let started = false

function subscribe(listener: () => void) {
  listeners.add(listener)
  if (!started) {
    started = true
    reducedMotion.addEventListener('change', () => {
      refresh()
      sampleFrames()
    })
    // macOS 上同步认不出芯片时先按低档，异步查清后再升
    void detectAppleSilicon().then(refresh)
    sampleFrames()
  }
  return () => {
    listeners.delete(listener)
  }
}

export function useAnimationLevel(): AnimationLevel {
  return useSyncExternalStore(subscribe, () => level)
}
