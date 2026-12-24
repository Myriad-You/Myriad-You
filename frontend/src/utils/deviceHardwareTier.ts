/**
 * 硬件是否够跑最高动效档
 *
 * - Android：内存 ≥ 8GB 且 ≥ 8 核
 * - iOS：系统版本 ≥ 18
 * - macOS：Apple 芯片；认不出时按不达标
 * - Windows / Linux：内存 ≥ 8 且 ≥ 6 核；拿不到内存时要 ≥ 8 核
 *
 * deviceMemory 是粗略分桶，最高只报 8，Safari 和 Firefox 没有这个值。
 */

type OsKind = 'android' | 'ios' | 'macos' | 'windows' | 'linux' | 'unknown'

interface UserAgentData {
  platform?: string
  getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string, platform?: string }>
}

const nav = navigator as Navigator & { deviceMemory?: number, userAgentData?: UserAgentData }
const ua = nav.userAgent

/** iPadOS 桌面模式：自称 Mac，但支持多点触控 */
function isIpadDesktopMode(): boolean {
  if (nav.maxTouchPoints <= 1) return false
  return nav.platform === 'MacIntel' || /Macintosh|Mac OS X/i.test(ua)
}

function detectOs(): OsKind {
  const platform = nav.userAgentData?.platform?.toLowerCase()
  switch (platform) {
    case 'android':
    case 'ios':
    case 'macos':
    case 'windows':
    case 'linux':
      return platform
  }
  // Android 的 UA 里也有 Linux，要先判断
  if (/Android/i.test(ua)) return 'android'
  if (/iPhone|iPod|iPad/i.test(ua) || isIpadDesktopMode()) return 'ios'
  if (/Mac OS X|Macintosh/i.test(ua)) return 'macos'
  if (/Windows NT|Win64|WOW64|Windows /i.test(ua)) return 'windows'
  if (/Linux/i.test(ua)) return 'linux'
  return 'unknown'
}

const os = detectOs()

/** undefined = 还没查；null = 查过但认不出 */
let appleSilicon: boolean | null | undefined

/** 从显卡名判断芯片，每次打开页面最多查一次 */
function probeWebGl(): boolean | null {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl', { powerPreference: 'low-power' })
    const info = gl?.getExtension('WEBGL_debug_renderer_info')
    const renderer = gl && info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    if (/Apple\s+M\d|Apple GPU/i.test(renderer)) return true
    if (/Apple/i.test(renderer)) return /Intel/i.test(renderer) ? null : true
    if (/Intel|AMD|NVIDIA/i.test(renderer)) return false
  } catch {
    // 没有 WebGL：认不出
  }
  return null
}

/** Chromium 能异步问到架构，其余浏览器同步看显卡名 */
const canAskArchitecture = typeof nav.userAgentData?.getHighEntropyValues === 'function'
if (os === 'macos') {
  if (/\b(?:Mac OS X|Macintosh).*ARM64\b/i.test(ua)) appleSilicon = true
  else if (!canAskArchitecture) appleSilicon = probeWebGl()
}

/** 查清 macOS 的芯片；其他系统立即返回 */
export async function detectAppleSilicon(): Promise<void> {
  if (os !== 'macos' || appleSilicon !== undefined) return
  try {
    const values = await nav.userAgentData?.getHighEntropyValues?.(['architecture', 'platform'])
    const architecture = values?.architecture?.toLowerCase() ?? ''
    if (architecture.startsWith('arm')) appleSilicon = true
    else if (architecture.startsWith('x86')) appleSilicon = false
  } catch {
    // 问不到就看显卡名
  }
  appleSilicon ??= probeWebGl()
}

function iosVersion(): number {
  return Number(ua.match(/OS (\d+)[._]\d+/i)?.[1] ?? ua.match(/OS (\d+)/i)?.[1] ?? 0)
}

export function isHighHardware(): boolean {
  const cores = nav.hardwareConcurrency || 0
  const memory = nav.deviceMemory || null
  switch (os) {
    case 'ios':
      return iosVersion() >= 18
    case 'macos':
      return appleSilicon === true
    case 'windows':
    case 'linux':
      return memory === null ? cores >= 8 : memory >= 8 && cores >= 6
    default:
      return memory !== null && memory >= 8 && cores >= 8
  }
}
