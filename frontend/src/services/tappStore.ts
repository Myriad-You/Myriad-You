/**
 * 官方 Tapp 商店的实时目录：每次打开商店时从 tapp-store 仓库读取，不随网站一起打包
 *
 * 目录是外部数据，只取用得到的字段并逐个检查；格式不对的应用直接略过。
 * 首选 GitHub，连不上时改走 jsDelivr 的镜像。
 */

import type { Locale } from '../i18n'

const HOSTS = [
  'https://raw.githubusercontent.com/Myriad-You/tapp-store/main/',
  'https://cdn.jsdelivr.net/gh/Myriad-You/tapp-store@main/',
]

export const STORE_CATEGORIES = [
  'ai',
  'data',
  'developer',
  'game',
  'media',
  'productivity',
  'social',
  'utility',
] as const

export type StoreCategory = (typeof STORE_CATEGORIES)[number]

export interface StorePreview {
  html: string
  styles: string[]
  width: number
  height: number
  theme: 'light' | 'dark'
  /** 画面比例和容器不同时，铺满裁切还是完整显示，以及以哪一点为中心 */
  fit: 'cover' | 'contain'
  focus: { x: number, y: number }
}

interface StoreText {
  name: string
  description: string
  details: string
  preview?: StorePreview
}

export interface StoreListing {
  id: string
  version: string
  author: string
  category: StoreCategory
  /** 图标底色，只接受十六进制颜色 */
  color?: string
  /** 可以直接当图片地址用的矢量图标 */
  icon?: string
  /** 图标自带底色，不再垫一层主题色 */
  standalone: boolean
  /** 没有矢量图标时显示的字符 */
  glyph: string
  featured: boolean
  /** 毫秒时间戳；没有就是 0 */
  updatedAt: number
  /** 安装包大小，单位字节 */
  size: number
  license: string
  homepage?: string
  repository?: string
  permissions: string[]
  languages: string[]
  text: StoreText
  locales: Partial<Record<Locale, Partial<StoreText>>>
  /** 搜索用：各语言的名字、说明、介绍、作者和标签 */
  keywords: string
}

type Data = Record<string, unknown>

function isData(value: unknown): value is Data {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
const texts = (value: unknown) => (Array.isArray(value) ? value.map(text).filter(Boolean) : [])
const webUrl = (value: unknown) => (/^https?:\/\//.test(text(value)) ? text(value) : undefined)

async function read(path: string, signal: AbortSignal, cache?: RequestCache): Promise<string> {
  let failure: unknown
  for (const host of HOSTS) {
    try {
      const response = await fetch(host + path, {
        cache,
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        signal: AbortSignal.any([signal, AbortSignal.timeout(10000)]),
      })
      if (response.ok) return await response.text()
      failure = new Error(`Tapp store: HTTP ${response.status}`)
    } catch (error) {
      signal.throwIfAborted()
      failure = error
    }
  }
  throw failure
}

/** 图标统一画成白色；单独当图片用的 SVG 必须带命名空间 */
function iconUrl(svg: string): string | undefined {
  if (!svg.startsWith('<svg')) return undefined
  const source = svg.includes('xmlns=') ? svg : svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')
  return `data:image/svg+xml,${encodeURIComponent(source.replaceAll('currentColor', '#fff'))}`
}

function parsePreview(value: unknown, id: string): StorePreview | undefined {
  if (!isData(value) || !isData(value.viewport)) return undefined
  const { width, height } = value.viewport
  const styles = Array.isArray(value.styles) ? value.styles : []
  // 只读应用自己目录里的文件
  const own = (path: unknown): path is string =>
    typeof path === 'string' && path.startsWith(`apps/${id}/`) && /^[\w./-]+$/.test(path) && !path.includes('..')
  if (!own(value.html) || !styles.every(own)) return undefined
  if (typeof width !== 'number' || typeof height !== 'number' || width < 200 || height < 200) return undefined
  const focus = isData(value.focus) ? value.focus : {}
  const ratio = (point: unknown) => (typeof point === 'number' ? Math.min(1, Math.max(0, point)) : 0.5)
  return {
    html: value.html,
    styles,
    width,
    height,
    theme: value.theme === 'light' ? 'light' : 'dark',
    fit: value.fit === 'contain' ? 'contain' : 'cover',
    focus: { x: ratio(focus.x), y: ratio(focus.y) },
  }
}

function parseText(value: Data, id: string): Partial<StoreText> {
  const parsed: Partial<StoreText> = {}
  if (text(value.name)) parsed.name = text(value.name)
  if (text(value.description)) parsed.description = text(value.description)
  if (text(value.long_description)) parsed.details = text(value.long_description)
  const preview = parsePreview(value.preview, id)
  if (preview) parsed.preview = preview
  return parsed
}

/** 声明过的语言，加上默认文案本身的语言 */
function languagesOf(value: Data, sample: string): string[] {
  const download = isData(value.download) ? value.download : {}
  const tags = [value.locales, download.i18n].flatMap((entry) => (isData(entry) ? Object.keys(entry) : []))
  if (/[\u3040-\u30FF]/.test(sample)) tags.push('ja')
  else if (/[\u3400-\u9FFF]/.test(sample)) tags.push('zh')
  return [...new Set(tags.map((tag) => tag.split(/[-_]/)[0].toLowerCase()))].sort()
}

function parseListing(value: unknown): StoreListing | null {
  if (!isData(value)) return null
  const id = text(value.id)
  const base = parseText(value, id)
  if (!/^[\w.-]+$/.test(id) || !base.name) return null

  const locales: StoreListing['locales'] = {}
  if (isData(value.locales)) {
    for (const locale of ['en-US', 'ja-JP'] as const) {
      const entry = value.locales[locale]
      if (isData(entry)) locales[locale] = parseText(entry, id)
    }
  }
  const author = isData(value.author) ? text(value.author.name) : ''
  const color = text(value.theme_color)
  const icon = text(value.icon_svg)
  return {
    id,
    version: text(value.version),
    author,
    category: STORE_CATEGORIES.find((category) => category === value.category) ?? 'utility',
    color: /^#[\da-f]{3,8}$/i.test(color) ? color : undefined,
    icon: iconUrl(icon),
    standalone: icon.startsWith('<svg') && !/currentcolor/i.test(icon),
    glyph: text(value.icon).length <= 4 && text(value.icon) ? text(value.icon) : base.name.slice(0, 1),
    featured: value.featured === true,
    updatedAt: Date.parse(text(value.updated_at)) || 0,
    size: typeof value.size === 'number' ? value.size : 0,
    license: text(value.license),
    homepage: webUrl(value.homepage),
    repository: webUrl(value.repository),
    permissions: texts(value.permissions),
    languages: languagesOf(value, `${base.name}${base.description ?? ''}`),
    text: { description: '', details: '', ...base, name: base.name },
    locales,
    keywords: [base, ...Object.values(locales)]
      .flatMap((entry) => [entry.name, entry.description, entry.details])
      .concat(author, texts(value.tags))
      .join(' ')
      .toLowerCase(),
  }
}

/** refresh：跳过浏览器缓存，重新读一遍 */
export async function loadStore(signal: AbortSignal, refresh = false): Promise<StoreListing[]> {
  const index: unknown = JSON.parse(await read('index.json', signal, refresh ? 'reload' : undefined))
  const apps = isData(index) && Array.isArray(index.apps) ? index.apps : []
  const listings = apps.map(parseListing).filter((app) => app !== null)
  if (!listings.length) throw new Error('Tapp store: empty catalog')
  return listings
}

/** 应用没有这种语言时显示中文，与商店一致 */
export function listingText(app: StoreListing, locale: Locale): StoreText {
  return { ...app.text, ...app.locales[locale] }
}

/**
 * 应用作者提供的静态预览页，拼成一份独立文档
 *
 * 放进不带任何权限的 iframe：脚本不会运行，内容安全策略也不许它加载外部文件。
 * 这里再去掉会跳转或嵌套页面的标签，做法与 Myriad 里的商店一致。
 */
export async function loadPreview(preview: StorePreview, signal: AbortSignal): Promise<string> {
  const [html, ...styles] = await Promise.all([preview.html, ...preview.styles].map((path) => read(path, signal)))
  const page = new DOMParser().parseFromString(html, 'text/html')
  const css = [...Array.from(page.querySelectorAll('style'), (style) => style.textContent), ...styles]
    .join('\n')
    .replaceAll(/<\/style/gi, '<\\/style')
  page.querySelectorAll('script,style,meta,link,base,title,iframe,object,embed').forEach((node) => node.remove())
  page.querySelectorAll('[src],[srcset]').forEach((node) => {
    node.removeAttribute('src')
    node.removeAttribute('srcset')
  })

  const { theme } = preview
  const root = page.documentElement
  root.classList.add(theme)
  root.dataset.theme = theme
  page.head.innerHTML = `<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'">
<style>:root{color-scheme:${theme}}*,*::before,*::after{box-sizing:border-box}
body{margin:0;color:light-dark(#1d1d1f,#f5f5f7);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",sans-serif;background:light-dark(#f5f5f7,#151516)}
${css}
html,body{width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}</style>`
  return `<!doctype html>${root.outerHTML}`
}
