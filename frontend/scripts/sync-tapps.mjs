/**
 * Tapp store sync — builds the "apps" section's material from the official
 * store repository (Myriad-You/tapp-store): the app list, every icon, and a
 * screenshot of each app in the pool the section draws from.
 *
 * Screenshots are the store's own previews: the static page each author ships
 * for the store listing, rendered at the size its catalog entry declares and
 * wrapped the way Myriad's store wraps it (sanitizeTappPreview.ts upstream),
 * minus the store's 1rem body padding, which shows as a frame around the page.
 *
 * Output:
 *   src/content/tapps.json            id, names, color, author of every app
 *   public/tapps/icons/<id>.svg       icon glyph, white, for a colored tile
 *   public/tapps/<id>-<lang>.webp     featured apps; only languages the app has
 *
 * Usage: `pnpm sync:tapps` (needs raw.githubusercontent.com and an installed
 * Edge or Chrome). To follow the store, bump STORE_REF and re-run; review the
 * screenshots. Set BROWSER to use another Chromium binary.
 */
import { Buffer } from 'node:buffer'
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import sharp from 'sharp'

/** Pinned by commit so the section only changes when someone re-runs this. */
const STORE_REF = '41e6288588c683673e588cf095cbc352d54fdc9f'
const BASE = `https://raw.githubusercontent.com/Myriad-You/tapp-store/${STORE_REF}`

const FE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(FE, 'public', 'tapps')

/** Shown in random order, any of them as the large tile, so all are 16:10. */
const FEATURED = [
  'com.myriad.doudizhu',
  'cn.echootaku.railway-studio',
  'com.myriad.music-player',
  'cn.echootaku.days',
  'cn.astelysin.signature-board',
  'cn.echootaku.gomoku',
  'cn.echootaku.footprint-earth',
  'cn.echootaku.persona-stickers',
  'cn.xciy.rsshub-radar',
  'com.myriad.aro',
  'com.myriad.quick-notes',
  'io.github.xingjianya-86.linknav',
]
const SHOT_WIDTH = 1280

const LOCALES = { zh: null, en: 'en-US', ja: 'ja-JP' }

const BROWSERS = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
]

/** GitHub's raw host stalls now and then, so give up on a request early and try again. */
async function read(file, attempts = 5) {
  try {
    const response = await fetch(`${BASE}/${file}`, { signal: AbortSignal.timeout(6000) })
    if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`)
    return await response.text()
  } catch (error) {
    if (attempts <= 1) throw error
    return read(file, attempts - 1)
  }
}

/** Same document the store builds for its preview iframe; scripts never run. */
async function previewDocument(preview, theme) {
  const [html, ...styles] = await Promise.all([preview.html, ...preview.styles].map(read))
  const inline = Array.from(html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g), (match) => match[1])
  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/)?.[1] ?? html)
    .replaceAll(
      /<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<title>[\s\S]*?<\/title>|<!doctype[^>]*>|<\/?(?:html|head|body|meta|link|base)\b[^>]*>/gi,
      '',
    )
    // Like the store: no external files, and an image without a source draws nothing.
    .replaceAll(/(<img[^>]*?)\s(?:src|srcset)="[^"]*"/gi, '$1')
  const rootClass = html.match(/<html[^>]*\sclass="([^"]*)"/)?.[1] ?? ''
  return `<!doctype html><html class="${rootClass} ${theme}" data-theme="${theme}"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'">
<style>:root{color-scheme:${theme}}*,*::before,*::after{box-sizing:border-box}
body{margin:0;color:light-dark(#1d1d1f,#f5f5f7);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",sans-serif;background:light-dark(#f5f5f7,#151516)}
${[...inline, ...styles].join('\n')}
html,body{width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important}</style></head><body>${body}</body></html>`
}

/** Minimal DevTools client: one headless browser, one page, screenshots. */
async function openBrowser() {
  const binary = BROWSERS.find((candidate) => candidate && existsSync(candidate))
  if (!binary) throw new Error('No Edge or Chrome found; set BROWSER to a Chromium binary')
  // Kept between runs: Windows holds on to a profile's files for a while after the browser quits.
  const profile = path.join(FE, 'node_modules', '.cache', 'sync-tapps')
  mkdirSync(profile, { recursive: true })
  const child = spawn(
    binary,
    ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank'],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  )
  const endpoint = await new Promise((resolve, reject) => {
    let log = ''
    child.stderr.on('data', (chunk) => {
      log += chunk
      const match = log.match(/ws:\/\/\S+/)
      if (match) resolve(match[0])
    })
    setTimeout(() => reject(new Error('Browser did not start')), 60000).unref()
  })
  const socket = new WebSocket(endpoint)
  await new Promise((resolve) => socket.addEventListener('open', resolve, { once: true }))

  let lastId = 0
  const pending = new Map()
  socket.addEventListener('message', ({ data }) => {
    const { id, result, error } = JSON.parse(data)
    if (!id) return
    const { resolve, reject } = pending.get(id)
    pending.delete(id)
    if (error) reject(new Error(error.message))
    else resolve(result)
  })
  const send = (method, params, sessionId) =>
    new Promise((resolve, reject) => {
      lastId += 1
      pending.set(lastId, { resolve, reject })
      socket.send(JSON.stringify({ id: lastId, method, params, sessionId }))
    })

  const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })

  return {
    async screenshot(html, [width, height], theme) {
      // Some pages declare both schemes and follow the browser's preference.
      await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] }, sessionId)
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false }, sessionId)
      // A real navigation: a document written into about:blank stays in quirks mode.
      const file = path.join(profile, 'preview.html')
      writeFileSync(file, html)
      await send('Page.navigate', { url: pathToFileURL(file).href }, sessionId)
      await send('Runtime.evaluate', { expression: 'new Promise((done) => setTimeout(done, 500))', awaitPromise: true }, sessionId)
      const { data } = await send('Page.captureScreenshot', { format: 'png' }, sessionId)
      return Buffer.from(data, 'base64')
    },
    async close() {
      // The process started above may hand over to another one and exit early,
      // so the closed connection is what tells that the browser is gone.
      const closed = new Promise((resolve) => socket.addEventListener('close', resolve, { once: true }))
      void send('Browser.close').catch(() => {})
      await closed
      child.stderr.destroy()
    },
  }
}

const { apps } = JSON.parse(await read('index.json'))
rmSync(OUT, { recursive: true, force: true })
mkdirSync(path.join(OUT, 'icons'), { recursive: true })

const browser = await openBrowser()
const shots = new Map()
try {
  for (const id of FEATURED) {
    const app = apps.find((candidate) => candidate.id === id)
    if (!app?.preview) throw new Error(`${id}: not in the store, or has no preview`)
    const langs = []
    for (const [lang, locale] of Object.entries(LOCALES)) {
      const preview = locale ? app.locales?.[locale]?.preview : app.preview
      if (!preview) continue
      const theme = preview.theme === 'light' ? 'light' : 'dark'
      const png = await browser.screenshot(
        await previewDocument(preview, theme),
        [preview.viewport.width, preview.viewport.width / 1.6],
        theme,
      )
      const image = await sharp(png).resize({ width: SHOT_WIDTH }).webp({ quality: 84, effort: 6 }).toBuffer()
      writeFileSync(path.join(OUT, `${id}-${lang}.webp`), image)
      langs.push(lang)
      console.log(`  ${`${id}-${lang}`.padEnd(36)} ${(image.length / 1024).toFixed(0).padStart(4)}KB`)
    }
    shots.set(id, langs)
  }
} finally {
  await browser.close()
}

const list = []
for (const app of apps) {
  // A few apps have a character instead of a vector icon, or only an icon on their widget.
  const glyph = app.icon_svg
    ? undefined
    : (app.icon ?? JSON.parse(await read(app.download.manifest)).widgets?.[0]?.icon)
  if (app.icon_svg) {
    // Inline SVG may leave out the namespace; a standalone file needs it.
    const svg = app.icon_svg.includes('xmlns=')
      ? app.icon_svg
      : app.icon_svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')
    writeFileSync(path.join(OUT, 'icons', `${app.id}.svg`), svg.replaceAll('currentColor', '#fff'))
  }
  list.push({
    id: app.id,
    name: { zh: app.name, en: app.locales?.['en-US']?.name, ja: app.locales?.['ja-JP']?.name },
    author: app.author.name,
    color: app.theme_color,
    glyph,
    shots: shots.get(app.id),
  })
}
writeFileSync(path.join(FE, 'src', 'content', 'tapps.json'), `${JSON.stringify(list, null, 2)}\n`)
console.log(`\n  ${list.length} apps, ${shots.size} featured (tapp-store ${STORE_REF.slice(0, 7)})`)
