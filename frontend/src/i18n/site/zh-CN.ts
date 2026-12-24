import type { SiteTranslations } from './types'
import { zhDeploymentGuide } from '../deployment/zh-CN'

export const zhSite: SiteTranslations = {
  slogan: '万千光芒，汇于一处。',
  description:
    'Myriad 是自托管的个人主页：把你在各个平台留下的足迹收进一个站点，再配一位全站一份的角色——她有自己的 2.5D 形象，陪来访的人聊天，也替你做事。',
  copyright: '© {year} Myriad',

  nav: {
    label: '页面导航',
    showcase: '产品',
    platforms: '平台',
    design: '界面',
    deploy: '部署',
    community: '社区',
    menu: '打开菜单',
    closeMenu: '关闭菜单',
    backToTop: '回到顶部',
    stars: 'GitHub 上有 {count} 个 Star',
    skipToContent: '跳到正文',
  },

  hero: {
    title: '让每一个你，被看见',
    lead: 'Myriad 是放在你自己服务器上的个人主页。它收下你在各个平台的足迹，还住着一个她：陪来访的人聊天，也替你做事。',
    figureAlt: 'Arael：粉紫色短发、穿水手领的少女',
    // 她身后那面小组件墙的演示内容，均为虚构
    widgets: {
      greeting: '早上好',
      date: '10月23日星期五',
      weather: '晴',
      city: '横滨',
      animeFirst: '星落之港',
      animeSecond: '夜灯之街',
      repo: '给静态站用的灯笼主题',
      recent: '最近活动',
      played: '游玩时长 +2 小时 0 分钟',
      added: '新增 纸飞机与夏天',
      friend: '小行星书房',
      friendNote: '读书与随笔',
      devLevel: '活跃开发者',
      commits: '提交',
      repos: '仓库',
    },
    primaryCta: '开始部署',
    secondaryCta: '在 GitHub 上查看',
  },

  showcase: {
    kicker: '产品巡览',
    title: '一个站点，装下你的数字生活',
    lead: '首页、角色、报告、资料库、小应用和博客，都住在同一个 Myriad 里。下面的画面全部来自真实的前端。',
    note: '演示画面由仓库里的前端接本地实例离屏渲染；站长、作品和数字是合成样例，回复与生成过程是预先写好的替身。',
    tabsLabel: '产品功能',
    pause: '暂停动画',
    play: '播放动画',
    items: {
      home: {
        title: '首页',
        summary: '小组件随你摆，足迹一屏看完。',
        points: [
          '标准 16×4 或自由 16×8 网格，自由布局还能贴贴纸',
          '报告卡、音乐、天气、友链、最近活动和她的小组件都在这里',
          '装好的 Tapp 也能往首页放小组件',
        ],
        alt: 'Myriad 首页：大标题下是站长名片和一排小组件——问候、社交图标、报告卡、她的立绘、友链、天气、音乐和最近活动。',
      },
      chat: {
        title: '和她说话',
        summary: '全站一份人设，对谁说话都是同一个人。',
        points: [
          '名字、性格、立绘由站长定；没起名字时她叫 Arael',
          '长按页面空白处叫出面板，Tab 在「聊天」和「做事」之间切换',
          '没开语音时，口型由回复文字推出，中日英各按自己的发音',
        ],
        alt: '首页上长按空白处呼出 Agent 面板，切到「聊天」输入一句话；她的回复逐字出现，面板上方她的脸跟着回复动嘴。',
      },
      face: {
        title: '2.5D 形象',
        summary: '分层立绘，在浏览器里实时动起来。',
        points: [
          '基于 Anime2.5DRig 在浏览器里播放，服务器不做 GPU 推理',
          '主立绘可以生成也可以上传，分层来自 PSD 或自动拆层服务',
          '眨眼、口型、头身摆动和表情，聊天时她会自己挑',
        ],
        alt: '人物设定的「动作调整」：左边是她的上半身，右边是表情按钮；依次点击后她的表情跟着变化，有的表情会画上符号。',
      },
      report: {
        title: '平台报告',
        summary: '每个平台一份画像，分三幕播放。',
        points: [
          '画像、口味、亮点三幕，点首页的报告卡就在弹窗里逐幕播放',
          '报告由模型按平台数据撰写',
          '站长在同一处重新生成，设置有效期和报告风格',
        ],
        alt: '点击首页 Steam 报告卡上的播放：弹窗里分「画像」「口味」「亮点」三幕逐句放出，下方是相关的游戏封面。',
      },
      library: {
        title: '资料库',
        summary: '游戏、番剧、影视、书籍和音乐，收在一处。',
        points: [
          '从连接的平台同步，按类型筛选，每类的来源都可以设',
          '列表或无限画布：拖动、方向键平移、滚轮缩放',
          '低端设备自动回退到列表',
        ],
        alt: '资料库的无限画布：拖动画布、缩小，再用左侧的类别切换到游戏、视频和全部。',
      },
      tapp: {
        title: 'Tapp 小应用',
        summary: '一句话生成小应用，跑在沙箱里。',
        points: [
          '可以是页面、首页小组件，或两者都有',
          '安装时批准权限；宿主密钥和应用凭据不进沙箱，报错里也不出现',
          '在游乐场预览后安装或导出 .tapp，也可以从 Tapp 商店安装',
        ],
        alt: 'Tapp 游乐场：输入「做一个番茄钟」，生成步骤逐条出现；完成后左边预览里出现番茄钟、右边是代码，点击开始后倒计时从 25:00 往下走。',
      },
      blog: {
        title: '博客',
        summary: '在创作台写作，发布成静态博客。',
        points: [
          '发布后用 Hugo 主题生成静态博客，挂在 /blog',
          '页面不跑脚本，评论和友链申请是同源嵌入页',
          'RSS、Notion、RSSHub 订阅在内置的「订阅」应用里读',
        ],
        alt: '在博客页打开创作台编辑器，写下标题和一段正文后点发布；回到博客首页，新文章排在最上面，点进去是文章页。',
      },
    },
  },

  platforms: {
    kicker: '平台',
    title: '11 个平台的足迹，收进一个主页',
    lead: '接上你常用的账号，玩过的游戏、追过的番、喜欢的歌和写过的代码都会同步到你的站点，也可以设成定时更新。',
    groups: {
      played: '玩过的',
      watched: '看过、听过的',
      present: '常待的地方',
    },
    items: {
      github: { name: 'GitHub', data: '仓库、Star、贡献' },
      steam: { name: 'Steam', data: '游戏库、愿望单、游玩统计' },
      youtube: { name: 'YouTube', data: '公开频道数据、最近上传' },
      discord: { name: 'Discord', data: '资料、服务器、绑定账号' },
      myanimelist: { name: 'MyAnimeList', data: '动画、漫画列表与评分' },
      playstation: { name: 'PlayStation', data: '奖杯、奖杯等级、最近游戏' },
      bilibili: { name: 'Bilibili', data: '收藏、追番、观看历史' },
      netease: { name: '网易云音乐', data: '喜欢的歌、音乐品味' },
      bangumi: { name: 'Bangumi', data: '收藏、评分、追看状态' },
      x: { name: 'X', data: '资料与帖子' },
      xbox: { name: 'Xbox', data: '成就、Gamerscore、最近游戏' },
    },
  },

  design: {
    kicker: '界面',
    title: '壁纸定下配色，质感由你挑选',
    lead: '主色从壁纸里提取，标题、按钮和卡片跟着联动；卡片质感可以在玻璃、流体、纯色、轻盈和描边之间切换。点一下试试，整个页面都会跟着变。',
    surfaceLabel: '卡片质感',
    surfaceHint: '只在这次浏览中生效',
    liquidNote: '流体玻璃对显卡要求较高',
    paletteLabel: '从当前壁纸提取的配色',
    palette: {
      primary: '主色',
      secondary: '辅色',
      accent: '点缀',
      light: '浅调',
      dark: '深调',
    },
    points: [
      '明暗两套主题，也可以跟随系统',
      '动效按设备性能自动分级，低配设备也流畅',
      '壁纸、标题字体和标题颜色都能自己换',
    ],
    previewLabel: '质感预览',
  },

  capabilities: {
    kicker: '还有',
    title: '一个站点，能做的不止这些',
    lead: '数据归属、对外连接、权限和运维，这些也都替你考虑到了。',
    items: {
      selfHosted: {
        title: '数据在你自己的服务器上',
        body: '站点和数据都放在你自己的服务器上，公开还是私有由你定。聊天和生成报告时，相关内容会发给你配置的模型服务商。',
      },
      work: {
        title: '交给她做事',
        body: '「做事」模式下，她按授予的权限计划、确认、执行，支持记忆、技能、定时任务与 MCP。',
      },
      groups: {
        title: '群聊与私聊',
        body: '她也在 QQ、Telegram、Discord 的群里，被 @ 时回话；私聊 Bot 配对后走同一条做事的流水线。',
      },
      federation: {
        title: '联邦',
        body: '支持 ActivityPub 与 MFP，可以关注别的站点，也支持频道与环网。',
      },
      visibility: {
        title: '谁能看见，由你决定',
        body: '资料库、Phantasi、Tapp、Agent 可分别对所有人、登录用户或管理员开放；搜索引擎收录与 AI 引用也能单独设置。',
      },
      accounts: {
        title: '账号与登录',
        body: '本地账号，内置 GitHub 登录，也支持任意 OIDC，例如 Authentik、Keycloak、Google。',
      },
      languages: {
        title: '七种界面语言',
        body: '简体中文、繁體中文、English、日本語、한국어、Français、Deutsch。',
      },
      updates: {
        title: '一键换版与回滚',
        body: '在 /config → 关于 → 更新管理里完成；使用内置数据库时，会先给 pgdata 拍快照。',
      },
      lowMemory: {
        title: '小主机也能跑',
        body: '为约 1 GiB 内存的主机准备了内存节约档，支持 linux/amd64 与 linux/arm64。',
      },
    },
  },

  deploy: {
    kicker: '部署',
    title: '部署属于你的 Myriad',
    lead: '推荐先用安装部署器生成配置，再在你的 Docker 主机或面板里部署。首次安装、旧站升级和日常维护，教程里都写好了。',
    steps: [
      {
        title: '准备主机',
        body: '一台能运行 Docker 的 linux/amd64 或 linux/arm64 主机；公网站点先把域名解析好，并准备 HTTPS。',
      },
      {
        title: '生成配置',
        body: '在安装部署器里选好部署平台、域名、数据库和资源档位，生成 docker-compose.yml、.env 与 DEPLOY.md。',
      },
      {
        title: '启动并认领',
        body: '按 DEPLOY.md 准备目录并启动，打开站点，用安装暗号创建站长账号。',
      },
    ],
    openGenerator: '打开安装部署器',
    openGuide: '阅读完整教程',
    guideTitle: '安装教程',
    releases: '发布记录',
    panelsLabel: '部署器支持的平台',
    panels: [
      'Docker / CLI',
      '1Panel',
      '宝塔',
      'aaPanel',
      'Portainer',
      'Dockge',
      'Coolify',
      'Dokploy',
      'Nginx Proxy Manager',
      'Caddy',
    ],
    cliTitle: '命令行安装',
    cliCaption: '不用部署器时，也可以直接从官方仓库模板开始：',
    cliComment: '# 编辑 .env：填写密码、JWT_SECRET 与站点地址',
    copy: '复制命令',
    copied: '已复制',
    copyFailed: '复制失败，请手动选择文本',
    verified: '教程核对版本 {version} · {date}',
    guide: zhDeploymentGuide,
  },

  community: {
    kicker: '社区',
    title: '开源，和大家一起做',
    lead: 'Myriad 以 AGPL-3.0 协议开源。欢迎提 Issue、发 PR，或者只是来聊聊你的想法。',
    github: { action: '点个 Star' },
    contributors: { title: '他们正在一起写 Myriad', join: '下一个是你' },
    discord: { title: 'Discord', desc: '提问、闲聊，晒晒你的站点' },
    x: { title: 'X', desc: '关注项目动态' },
    telegram: { title: 'Telegram', desc: '官方社群，随时来聊' },
    qq: { title: 'QQ 群', desc: '中文群，点击复制', action: '复制群号', copied: '已复制' },
    resourcesLabel: '文档与资源',
    docs: '文档',
    quickstart: '快速开始',
    tappStore: 'Tapp 商店',
    issues: '反馈问题',
  },

  footer: {
    releases: '发布记录',
    generatorSource: '部署器源码',
    license: 'AGPL-3.0 许可',
  },

  configGenerator: {
    title: '安装部署器',
    loading: '正在从官方商店加载最新部署器…',
    loadError: '无法加载官方部署器。请检查到 GitHub 的网络连接后重试，或查看官方说明。',
    retry: '重新加载',
    source: '官方源码与说明',
    loadedVersion: '官方部署器 {version} · {revision}',
  },
}
