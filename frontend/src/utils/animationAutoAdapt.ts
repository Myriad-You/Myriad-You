/**
 * 动效自适应：可降不可升，结果记在 localStorage
 *
 * 页面空闲后只采一次样，帧率明显很差才降档；下次进站直接用低档，不再采样。
 */

const STORAGE_KEY = 'myriad-anim-auto-want-high'
const IDLE_BEFORE_SAMPLE_MS = 2500
const SAMPLE_GAPS = 24
const BAD_FRAME_MS = 34
const SEVERE_FRAME_MS = 50
const BAD_RATIO_THRESHOLD = 0.45
const MIN_SEVERE_FRAMES = 4
const AVG_FRAME_MS_THRESHOLD = 24
/** 超过这个间隔多半是切走了标签页，不算数 */
const MAX_GAP_MS = 120

/** 是否用高档；false 表示曾经降过档 */
export function getStoredAutoWantHigh(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== '0'
  } catch {
    return true
  }
}

function sample(onPoor: () => void) {
  if (document.hidden) return
  let last: number | null = null
  let gaps = 0
  let sum = 0
  let bad = 0
  let severe = 0

  const tick = (now: number) => {
    const gap = last === null ? 0 : now - last
    last = now
    if (gap > 0 && gap < MAX_GAP_MS) {
      gaps += 1
      sum += gap
      if (gap >= BAD_FRAME_MS) bad += 1
      if (gap >= SEVERE_FRAME_MS) severe += 1
    }
    if (gaps < SAMPLE_GAPS) {
      requestAnimationFrame(tick)
      return
    }
    if (
      bad / gaps >= BAD_RATIO_THRESHOLD &&
      severe >= MIN_SEVERE_FRAMES &&
      sum / gaps >= AVG_FRAME_MS_THRESHOLD
    ) {
      onPoor()
    }
  }
  requestAnimationFrame(tick)
}

let started = false

/** 空闲后采样；重复调用无效 */
export function startAutoFrameAdapt(onDemote: () => void): void {
  if (started || !getStoredAutoWantHigh()) return
  started = true

  const demote = () => {
    try {
      localStorage.setItem(STORAGE_KEY, '0')
    } catch {
      return
    }
    onDemote()
  }
  const waitThenSample = () => window.setTimeout(sample, IDLE_BEFORE_SAMPLE_MS, demote)
  const schedule = () => {
    // Safari 没有 requestIdleCallback
    if ('requestIdleCallback' in window) requestIdleCallback(waitThenSample, { timeout: 5000 })
    else waitThenSample()
  }

  if (!document.hidden) {
    schedule()
    return
  }
  document.addEventListener('visibilitychange', schedule, { once: true })
}
