/**
 * 外观切换（明暗 / 质感）的整页叠化
 *
 * 逐元素做 CSS 过渡时，各处时长不一，backdrop-filter 与渐变背景又无法插值，
 * 同一次切换会有的渐变、有的瞬变。这里改用 View Transitions：
 * 浏览器先拍下旧画面，新外观一次性就位，再把两幅画面整体叠化，任何属性都同步。
 * 不支持的浏览器与「减少动态效果」下直接切换。时长与曲线见 landing.css。
 */

import { flushSync } from 'react-dom'
import { prefersInstantMotion } from './motionPreference'

const SWITCHING_CLASS = 'appearance-switching'
let running = 0

export function switchAppearance(apply: () => void): void {
  if (prefersInstantMotion() || !('startViewTransition' in document)) {
    apply()
    return
  }

  const root = document.documentElement
  const transition = document.startViewTransition(() => {
    // 新画面要一步到位：叠化期间关掉元素自己的过渡，避免叠化里再套一层渐变
    root.classList.add(SWITCHING_CLASS)
    flushSync(apply)
  })
  running += 1
  // 连续点击时，上一次会被浏览器跳过并以 AbortError 结束，属正常情况
  transition.ready.catch(() => {})
  void transition.finished
    .catch(() => {})
    .then(() => {
      running -= 1
      if (running === 0) root.classList.remove(SWITCHING_CLASS)
    })
}
