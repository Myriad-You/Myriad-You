/**
 * 核对中文、日文标题字体有没有缺字：字体只裁了标题、按钮和导航用到的字，改了这些文案可能要重新裁。
 * 加 --write 会更新字表 src/assets/fonts/title-chars.json，裁字体时照它来。
 */
import { readFileSync, writeFileSync } from 'node:fs'
import process from 'node:process'

const LOCALES = { zh: 'zh-CN', ja: 'ja-JP' }
const CHARS = new URL('../src/assets/fonts/title-chars.json', import.meta.url)

/** 会用这套字体显示的文案字段 */
const FIELDS = [
  // 标题
  ...['title', 'moreTitle', 'makeTitle', 'guideTitle', 'slogan', 'summary'],
  // 导航、页脚链接和开关；label 是教程目录下的链接
  ...['showcase', 'platforms', 'apps', 'design', 'deploy', 'community', 'skipToContent', 'label'],
  ...['docs', 'quickstart', 'tappStore', 'issues', 'releases', 'generatorSource'],
  ...['language', 'appearance', 'light', 'dark', 'auto'],
  // 按钮和小标签
  ...['primaryCta', 'secondaryCta', 'openStore', 'openGuide', 'openGenerator', 'retry', 'source'],
  ...['copy', 'copyBlock', 'copied', 'copyFailed', 'widget', 'api', 'publish'],
]
const FIELD = new RegExp(`\\b(?:${FIELDS.join('|')}):\\s*'((?:\\\\.|[^'\\\\])*)'`, 'g')
/** 部署器支持的平台名，写成数组 */
const PANELS = /\bpanels: \[([^\]]*)\]/g
/** 页脚语言开关里的名字，写在组件里 */
const LANGUAGE_NAMES = '简体中文日本語'

function titleChars(locale) {
  const source = ['', 'site/', 'deployment/', 'tappGuide/']
    .map(dir => readFileSync(new URL(`../src/i18n/${dir}${locale}.ts`, import.meta.url), 'utf8'))
    .join('\n')
  const text = [FIELD, PANELS].flatMap(pattern => Array.from(source.matchAll(pattern), match => match[1]))
  return [...new Set(text.join('') + LANGUAGE_NAMES)].filter(char => char > '~').sort().join('')
}

const needed = Object.fromEntries(Object.entries(LOCALES).map(([key, locale]) => [key, titleChars(locale)]))

if (process.argv.includes('--write')) {
  writeFileSync(CHARS, `${JSON.stringify(needed, null, 2)}\n`)
}
else {
  const have = JSON.parse(readFileSync(CHARS, 'utf8'))
  for (const [key, chars] of Object.entries(needed)) {
    const missing = [...chars].filter(char => !have[key].includes(char)).join('')
    if (missing) {
      console.error(`标题字体（${key}）缺字：${missing}。请运行 node scripts/title-font.mjs --write，再重新裁字体`)
      process.exitCode = 1
    }
  }
}
