/**
 * Tapp 开发教程的事实：核对过的版本、文档地址、命令和示例代码
 *
 * 三种语言共用同一份示例，只换里面给人看的字。示例改动后要按教程重新做一遍：
 * 建项目、放进这些文件、`myriad-tapp check`、`myriad-tapp pack`。
 */

export const tappGuideReference = {
  verifiedAt: '2026-12-25',
  myriadVersion: 'v0.9.0',
  cliVersion: '0.2.1',
} as const

const tapp = 'https://github.com/Myriad-You/myriad-tapp'
const docs = `${tapp}/blob/main/docs`
const store = 'https://github.com/Myriad-You/tapp-store'

export const tappLinks = {
  quickstart: `${docs}/QUICKSTART.md`,
  api: `${docs}/API_REFERENCE.md`,
  manifest: `${docs}/MANIFEST.md`,
  widget: `${docs}/WIDGET.md`,
  design: `${docs}/DESIGN_SPEC.md`,
  styling: `${docs}/STYLING.md`,
  graphics: `${docs}/GRAPHICS.md`,
  troubleshooting: `${docs}/TROUBLESHOOTING.md`,
  cli: `${tapp}/tree/main/tools/tapp-cli`,
  store,
  contribute: `${store}#${encodeURIComponent('贡献应用')}`,
} as const

export const TAPP_EXAMPLE_ID = 'com.example.water'

export const tappCommands = {
  node: 'node --version',
  create: `npm install --global @myriad-you/tapp-cli@${tappGuideReference.cliVersion}\nmyriad-tapp init water --type both\ncd water`,
  pack: 'myriad-tapp check\nmyriad-tapp pack',
  submit: [
    'node scripts/check-pr-scope.mjs',
    `node scripts/validate-app.mjs --app ${TAPP_EXAMPLE_ID}`,
    `node scripts/sync-index.mjs validate --app ${TAPP_EXAMPLE_ID}`,
    `myriad-tapp check apps/${TAPP_EXAMPLE_ID}`,
  ].join('\n'),
} as const

export interface TappExampleText {
  name: string
  description: string
  author: string
  /** 页面标题，也是小组件里的那行字 */
  today: string
  unit: string
  add: string
  sharedComment: string
}

/** 示例「喝水记录」的全部文件，键是项目里的路径 */
export function tappExample(text: TappExampleText) {
  const widget = `<div class="widget">
  <strong data-count>0</strong>
  <span>${text.today}</span>
</div>`

  return {
    'manifest.json': `{
  "id": "${TAPP_EXAMPLE_ID}",
  "name": "${text.name}",
  "version": "0.1.0",
  "description": "${text.description}",
  "category": "utility",
  "author": { "name": "${text.author}" },
  "permissions": ["storage:read", "storage:write", "widget:register"],
  "core": { "entry": "core.js", "styles": "styles.css" },
  "page": { "entry": "page/index.js", "template": "page.html" },
  "widgets": [
    {
      "id": "starter",
      "name": "${text.name}",
      "defaultSize": "2x2",
      "sizes": ["2x2", "4x2"],
      "entry": "widget/index.js",
      "templates": {
        "2x2": "templates/starter-2x2.html",
        "4x2": "templates/starter-4x2.html"
      }
    }
  ]
}`,
    'core.js': `// ${text.sharedComment}
async function load() {
  const saved = await Tapp.storage.get('water')
  const today = new Date().toDateString()
  return saved && saved.day === today ? saved.count : 0
}

async function add() {
  const count = await load() + 1
  await Tapp.storage.set('water', { day: new Date().toDateString(), count })
  return count
}

module.exports = { load, add }`,
    'page.html': `<main class="page">
  <h1>${text.today}</h1>
  <p><strong data-count>0</strong> ${text.unit}</p>
  <button type="button" data-action="add">${text.add}</button>
</main>`,
    'page/index.js': `const water = require('../core.js')

Tapp.lifecycle.onReady(async () => {
  const count = document.querySelector('[data-count]')
  const button = document.querySelector('[data-action="add"]')

  count.textContent = await water.load()
  button.addEventListener('click', async () => {
    count.textContent = await water.add()
  })
})`,
    'templates/starter-2x2.html': widget,
    'templates/starter-4x2.html': widget,
    'widget/index.js': `const water = require('../core.js')

Tapp.widgets['starter'] = {
  render: async (container) => {
    container.querySelector('[data-count]').textContent = await water.load()
  },
}`,
    'styles.css': `body {
  margin: 0;
  color: var(--text-primary);
  font: 14px/1.5 system-ui, sans-serif;
}

.page,
.widget {
  box-sizing: border-box;
  display: grid;
  gap: 12px;
  place-content: center;
  justify-items: center;
}

.page {
  min-height: 100vh;
}

.widget {
  height: 100vh;
  border-radius: 12px;
  background: var(--bg-primary);
}

h1,
p {
  margin: 0;
}

strong {
  color: var(--tapp-primary);
  font-size: 48px;
  line-height: 1;
}

button {
  padding: 10px 20px;
  border: 0;
  border-radius: 8px;
  background: var(--tapp-primary);
  color: #fff;
  font: inherit;
  cursor: pointer;
}

button:focus-visible {
  outline: 2px solid var(--tapp-primary);
  outline-offset: 2px;
}`,
  }
}

/** 访问外部接口的两小段：写进 manifest.json 的声明，和代码里的调用 */
export const tappApiExample = {
  manifest: `"permissions": ["network:fetch"],
"apis": {
  "weather": {
    "type": "http",
    "endpoint": "https://api.example.com/weather/{{params.city}}",
    "method": "GET",
    "access": "protected"
  }
}`,
  call: `const weather = await Tapp.api('weather', { city: 'tokyo' })`,
} as const
