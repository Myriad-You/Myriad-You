/**
 * 核对中文、日文标题字体有没有缺字：粗体只裁了标题用到的字，常规体只裁了按钮和导航用到的字，
 * 改了这些文案可能要重新裁。
 * 加 --write 会更新字表 src/assets/fonts/title-chars.json，裁字体时照它来。
 */
import { readFileSync, writeFileSync } from 'node:fs'
import process from 'node:process'

const LOCALES = { zh: 'zh-CN', ja: 'ja-JP' }
const CHARS = new URL('../src/assets/fonts/title-chars.json', import.meta.url)

/** 用粗体显示的标题 */
const TITLES = ['title', 'moreTitle', 'makeTitle', 'slogan', 'summary']
/** 用常规体显示的文案；title 和 guideTitle 也出现在标签页和教程目录里 */
const LABELS = [
  ...['title', 'guideTitle'],
  // 导航、页脚链接和开关；label 是教程目录下的链接
  ...['showcase', 'platforms', 'apps', 'design', 'deploy', 'community', 'skipToContent', 'label'],
  ...['docs', 'quickstart', 'tappStore', 'issues', 'releases', 'generatorSource'],
  ...['language', 'appearance', 'light', 'dark', 'auto'],
  // 按钮和小标签
  ...['primaryCta', 'secondaryCta', 'openStore', 'openGuide', 'openGenerator', 'retry', 'source'],
  ...['copy', 'copyBlock', 'copied', 'copyFailed', 'widget', 'api', 'publish'],
]
const field = names => new RegExp(`\\b(?:${names.join('|')}):\\s*'((?:\\\\.|[^'\\\\])*)'`, 'g')
/** 部署器支持的平台名，写成数组 */
const PANELS = /\bpanels: \[([^\]]*)\]/g
/** 页脚语言开关里的名字，写在组件里 */
const LANGUAGE_NAMES = '简体中文日本語'

function titleChars(locale) {
  const source = ['', 'site/', 'deployment/', 'tappGuide/']
    .map(dir => readFileSync(new URL(`../src/i18n/${dir}${locale}.ts`, import.meta.url), 'utf8'))
    .join('\n')
  const collect = (patterns, extra = '') => {
    const text = patterns.flatMap(pattern => Array.from(source.matchAll(pattern), match => match[1]))
    return [...new Set(text.join('') + extra)].filter(char => char > '~').sort().join('')
  }
  return { regular: collect([field(LABELS), PANELS], LANGUAGE_NAMES), bold: collect([field(TITLES)]) }
}

/** 键名和字体文件对应：title-zh.woff2、title-zh-bold.woff2 */
const needed = Object.fromEntries(Object.entries(LOCALES).flatMap(([key, locale]) => {
  const { regular, bold } = titleChars(locale)
  return [[key, regular], [`${key}-bold`, bold]]
}))

if (process.argv.includes('--write')) {
  writeFileSync(CHARS, `${JSON.stringify(needed, null, 2)}\n`)
}
else {
  const have = JSON.parse(readFileSync(CHARS, 'utf8'))
  for (const [key, chars] of Object.entries(needed)) {
    const missing = [...chars].filter(char => !have[key]?.includes(char)).join('')
    if (missing) {
      console.error(`标题字体（${key}）缺字：${missing}。请运行 node scripts/title-font.mjs --write，再重新裁字体`)
      process.exitCode = 1
    }
  }
}
