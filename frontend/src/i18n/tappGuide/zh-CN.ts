import type { GuideContent } from '../../content/guide'
import { tappCommands as commands, tappLinks as links, tappApiExample, tappExample } from '../../content/tappGuide'

const files = tappExample({
  name: '喝水记录',
  description: '记下今天喝了几杯水',
  author: '你的名字',
  today: '今天喝了几杯水',
  unit: '杯',
  add: '再来一杯',
  sharedComment: '页面和小组件都用这两个函数',
})

export const zhTappGuide: GuideContent = {
  contentsLabel: '教程目录',
  resourcesLabel: '官方文档',
  sections: [
    {
      id: 'start',
      title: '先认识 Tapp',
      paragraphs: [
        'Tapp 是装进 Myriad 的小应用，用 HTML、CSS 和 JavaScript 写。这份教程带你从头做一个「喝水记录」，最后装进自己的 Myriad。',
      ],
      list: [
        '页面：单独打开的完整界面，适合功能多一些的应用。',
        '小组件：摆在首页上的卡片，一眼就能看到结果。一个 Tapp 可以只做其中一种，也可以两种都做。',
        '开始前准备好 Node.js 20 或更新版本、一个代码编辑器，以及一个你是管理员的 Myriad。',
      ],
      commands: [{ label: '查看 Node.js 版本', code: commands.node }],
      note: '不想写代码，也可以让 AI 来做：管理员在电脑上打开 Myriad 的 Tapp 页面，点「游乐场」，用一句话说出想法。做好后能直接安装，也能导出来继续改。使用前要先在系统设置里配置好 Pro AI 模型。',
    },
    {
      id: 'create',
      title: '新建项目',
      paragraphs: ['先装好官方的命令行工具，再用它建一个同时带页面和小组件的项目。只想做一种时，把 `both` 换成 `page` 或 `widget`。'],
      commands: [{ label: '安装工具并新建项目', code: commands.create }],
      list: [
        '`manifest.json`：应用的名称、版本和权限。',
        '`core.js`：页面和小组件共用的代码。',
        '`page.html` 和 `page/index.js`：页面的结构和代码。',
        '`templates/` 和 `widget/index.js`：小组件的结构和代码。',
        '`styles.css`：两边共用的样式。',
        '`types/` 和 `jsconfig.json`：让编辑器能提示 `Tapp` 的用法，不会打进安装包。',
      ],
      links: [{ label: '命令行工具说明', href: links.cli }],
    },
    {
      id: 'manifest',
      title: '填写应用信息和权限',
      paragraphs: ['用下面的内容替换 `manifest.json`，再把 `id` 和作者换成你自己的。'],
      commands: [{ label: 'manifest.json', code: files['manifest.json'] }],
      list: [
        '`id` 是应用的唯一标识，写成 `com.你的名字.应用名` 这样的格式。更新时靠它认出是同一个应用，定下来就不要再改。',
        '`permissions` 里写用到的权限。这个例子要读写数据，还带小组件，所以是这三项。',
        '`category` 从 `ai`、`data`、`developer`、`game`、`media`、`productivity`、`social`、`utility` 里选一个。',
      ],
      note: '写入数据、访问外部接口、使用 AI 这类权限，普通用户能不能用由站长决定。你自己是管理员，测试时不受影响。',
      links: [{ label: '全部字段和权限', href: links.manifest }],
    },
    {
      id: 'page',
      title: '做一个页面',
      paragraphs: [
        '页面显示今天喝了几杯，点一下按钮就加一杯。读取和保存放在 `core.js` 里，等会儿小组件也要用。',
        '页面准备好后，`Tapp.lifecycle.onReady` 里的代码才会运行，按钮也在这里绑定。',
      ],
      commands: [
        { label: 'core.js', code: files['core.js'] },
        { label: 'page.html', code: files['page.html'] },
        { label: 'page/index.js', code: files['page/index.js'] },
      ],
      note: 'Tapp 在隔离的环境里运行，不能直接用 `fetch`、`localStorage` 和 `alert`，要改用 `Tapp` 提供的功能。',
    },
    {
      id: 'widget',
      title: '做一个小组件',
      paragraphs: ['小组件先显示模板，再由 `render` 填进数据。`templates/` 里的两个文件对应两种尺寸，这里填一样的内容。'],
      commands: [
        { label: 'templates/starter-2x2.html 和 templates/starter-4x2.html', code: files['templates/starter-2x2.html'] },
        { label: 'widget/index.js', code: files['widget/index.js'] },
      ],
      list: [
        '`Tapp.widgets` 后面的名字，要和 `manifest.json` 里小组件的 `id` 一致。',
        '在页面里加一杯，首页上的小组件会自动刷新。',
        '加载时的占位画面由 Myriad 显示，不用自己做。',
      ],
      links: [{ label: '小组件开发指南', href: links.widget }],
    },
    {
      id: 'design',
      title: '让界面好看',
      paragraphs: ['Myriad 会把主题色和明暗配色传进来，用这几个变量写样式，换壁纸、切深色时会自动跟着变。'],
      commands: [{ label: 'styles.css', code: files['styles.css'] }],
      list: [
        '强调色用 `--tapp-primary`，文字用 `--text-primary`，背景用 `--bg-primary`，不要写死颜色。',
        '深色下的灰色用不带蓝调的中性灰。',
        '也可以用 Tailwind 的类名，但 `sm:`、`md:` 这类按屏幕宽度切换的写法不支持，请用 CSS 媒体查询。',
        '窄屏和宽屏、浅色和深色都看一遍，按钮要能用键盘操作。',
      ],
      links: [{ label: '界面设计规范', href: links.design }, { label: '样式写法', href: links.styling }],
    },
    {
      id: 'api',
      title: '常用接口',
      paragraphs: ['除了保存数据，Tapp 还能用到这些功能。冒号前是代码里的写法，需要权限的在后面标出。'],
      list: [
        '`Tapp.storage`：保存数据，每个用户各存各的。需要 `storage:read` 和 `storage:write`。',
        '`Tapp.shared`：站长写入、所有人都能读的数据，适合展示给访客。权限同上。',
        '`Tapp.ui.showNotification`：弹出一条通知。需要 `ui:notification`。',
        '`Tapp.platform`：读取 Myriad 里已连接平台的数据。需要 `platform:read`。',
        '`Tapp.persona.get`：读取角色的名字、心情和立绘。不需要权限。',
        '`Tapp.assets`：读取放在 `assets/` 里的图片、声音等文件，要先在 `manifest.json` 的 `assets` 里列出。',
        '`Tapp.i18n.t`：按当前语言取文字，文字放在 `i18n/` 文件夹里。',
        '`Tapp.api`：访问外部接口。先在 `manifest.json` 里声明，再按名字调用，写法如下。',
      ],
      commands: [
        { label: '在 manifest.json 里声明', code: tappApiExample.manifest },
        { label: '在代码里调用', code: tappApiExample.call },
      ],
      links: [{ label: '完整接口参考', href: links.api }, { label: '3D 和小游戏', href: links.graphics }],
    },
    {
      id: 'install',
      title: '检查、打包和安装',
      paragraphs: ['在项目文件夹里运行下面两条命令。`check` 会指出缺少的文件和权限，全部通过后再打包。'],
      commands: [{ label: '检查并打包', code: commands.pack }],
      list: [
        '安装包在 `dist/` 文件夹里，文件名是应用的 `id` 加上 `.tapp`。',
        '用管理员账号打开 Myriad 的 Tapp 页面，点「安装」，把安装包拖进去。',
        '装好后启动它，打开页面点几下，再把小组件加到首页，看数字对不对。',
        '改完代码想更新时，先把 `version` 调大，重新打包，再安装一次并确认「覆盖安装」。',
      ],
    },
    {
      id: 'publish',
      title: '提交到商店',
      paragraphs: ['想让别人也能装，就把它提交到官方的 Tapp 商店仓库。合并后，商店目录会自动更新。'],
      list: [
        '在 GitHub 上复刻 tapp-store 仓库，从 `main` 新开一个分支。',
        '在 `apps/` 里新建一个和应用 `id` 同名的文件夹，把项目文件放进去。`types/`、`jsconfig.json` 和 `dist/` 不用带。',
        '想在商店里显示长介绍和预览图，再加一个 `catalog.json`。',
        '在仓库根目录运行下面的检查，都通过后提交 Pull Request。命令里的 `id` 换成你自己的。',
      ],
      commands: [{ label: '提交前检查', code: commands.submit }],
      note: '一次只提交一个应用，不要改根目录的 `index.json`。更新已有的应用时，要把 `version` 调大。用到联邦、平台或管理类的敏感权限，需要维护者先审阅。',
      links: [{ label: '完整提交要求', href: links.contribute }],
    },
    {
      id: 'troubleshoot',
      title: '遇到问题时',
      list: [
        '小组件显示「需要启动 Tapp 以显示」：应用还没启动，点一下启动它。',
        '按钮点了没反应：不要在 HTML 里写 `onclick`，在 `onReady` 或 `render` 里用 `addEventListener` 绑定。',
        '数据读不到或保存不了：看看 `manifest.json` 里有没有写 `storage:read` 和 `storage:write`。',
        '网上的图片不显示：先把图片放进 `assets/`。一定要用外部图片时，在 `manifest.json` 里加上 `media:remote` 权限和 `remoteMedia` 域名，安装时再批准。',
        '安装时提示需要更新版本的 Myriad：应用用到了这个站点还没有的功能，先升级 Myriad。',
        '其他情况：打开浏览器的开发者工具，看控制台里的报错。',
      ],
      links: [{ label: '更多问题和解决办法', href: links.troubleshooting }],
    },
  ],
  resources: [
    { label: '快速入门', href: links.quickstart },
    { label: '接口参考', href: links.api },
    { label: '小组件开发指南', href: links.widget },
    { label: '界面设计规范', href: links.design },
    { label: 'Tapp 商店仓库', href: links.store },
  ],
}
