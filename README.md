# Myriad 官网(myriad-you)

Myriad 的官方静态网站 —— 单页、纯静态、零后端依赖。

`frontend/` 沿用 Myriad 主程序的设计语言(玻璃卡片、手写站名、明暗主题、分级动效)，做成一张滚动的落地页:

- **首屏**:一句大标题，中间是用自家 2.5D 播放器(`@myriad-you/figure-player`)实时演的角色，身后是两排缓缓流过的小组件(内容是演示数据)。最低动效档、不支持 WebGL2 或载入失败时显示静帧。
- 往下依次是:**产品巡览**(主仓库 README 的真实录屏，按语言与明暗切换)、**平台**、**界面**(现场切换全站卡片质感)、**更多能力**、**部署**(三步走、部署器与完整教程、命令行安装)、**社区**(社群入口与贡献者名单)与页尾(语言与外观开关在这里)。
- 页头分三块:左边 logo、中间导航、右边 GitHub Star 数，随滚动高亮当前板块。
- 无业务路由、无登录、无 Myriad 后端依赖;主程序的其他页面(Library / Brew / Reports / Config / Tapp 等)不在官网中。
- 「安装部署教程」提供从服务器准备、配置生成、首次初始化到 HTTPS、旧站升级和整站备份的步骤，支持中文、英文和日文。
- 「Myriad 安装部署器」通过轻量独立运行时加载官方 [com.myriad.config-generator](https://github.com/Myriad-You/tapp-store/tree/main/apps/com.myriad.config-generator)。每次打开先读取 `tapp-store/main` 的提交 SHA，再从同一提交下载目录、manifest、页面、样式、模块与词典。官网不再运行内置的生成器副本；上游保持接口兼容时，无需更新或重新发布官网就能使用新版。
- 远端应用只在没有同源权限的 sandbox iframe 内运行。宿主提供 CommonJS、语言与主题、通知、浏览器文件下载及固定的公共版本查询接口，应用无法读写官网 DOM、cookie 或存储。语言和主题变化不重建正在填写的表单。GitHub 不可达、资源不一致或新增未支持的能力时会显示重试与官方说明入口。
- 加载部署器需要访问 GitHub；镜像版本查询会使用 GitHub Release 和 Docker Hub；Docker Hub 不允许浏览器跨站读取，由官网页面经同源 `/api/image-tags`、`/api/updater-digest`(Pages Functions)代查，Docker Hub 限流时改查 Docker 镜像仓库和 Google 的镜像源；开发服务器会转发同名路径。没有 Functions 的静态托管查不到镜像，部署器无法生成配置。网络受限时可按官方说明手动填写已发布的版本。配置包含凭据，请保存在可信设备上，不要公开分享。
- 最新版本与 Star 数优先请求同源 `/api/github-meta`(Cloudflare Pages Function，边缘缓存 10 分钟；被 GitHub 限流时先用上次查到的结果),本地开发或没有 Functions 的托管直连 GitHub API；都取不到时回落到 `content/landing.ts` 的 `releaseFallback`。

## 本地运行

```bash
cd frontend
pnpm install
pnpm dev
```

构建静态产物:

```bash
cd frontend
pnpm build   # 输出到 frontend/dist/,任意静态服务器均可托管
```

## 常用检查

```bash
cd frontend
pnpm typecheck    # astro check
pnpm lint         # ESLint
pnpm stylelint    # Stylelint
pnpm test:generator-runtime # 验证远端包加载与隔离边界
```

## 修改站点内容

- **板块结构**(图标、链接、贡献者、平台与能力列表、录屏尺寸)在 `frontend/src/content/landing.ts`;品牌名与页脚备案号在 `frontend/src/content/site.ts`。
- **文案**在 `frontend/src/i18n/site/`(`zh-CN` / `en-US` / `ja-JP`,类型见 `types.ts`);问候语、语言与外观开关、质感名称在 `frontend/src/i18n/` 各语言文件。
- **页面组件**在 `frontend/src/components/landing/`,样式集中在同目录的 `landing.css`(类名统一 `lp-` 前缀，卡片一律用 `.glass` 表面令牌)。
- **产品录屏**在 `frontend/public/showcase/`,由 `pnpm sync:showcase` 从主仓库 `docs/assets/readme` 的固定提交同步(三种语言 × 明暗，约 16MB),并为每段动图生成一张静帧，用于「减少动态效果」、最低动效档、暂停按钮和加载占位。主仓库重录后，修改 `scripts/sync-showcase.mjs` 里的 `MEDIA_REF` 再运行一次，检查生成的静帧。
- **Tapp 商店的应用**由 `pnpm sync:tapps` 从 tapp-store 的固定提交同步：名单写进 `frontend/src/content/tapps.json`,图标和截图放在 `frontend/public/tapps/`。截图是商店自带的预览页，用本机的 Edge 或 Chrome 渲染；首页每次从里面随机挑几个。「打开 Tapp 商店」的窗口不用这份名单，直接读取商店的最新目录。商店更新后，修改 `scripts/sync-tapps.mjs` 里的 `STORE_REF` 再运行一次，检查生成的截图。
- **样式**:`frontend/src/styles/` 里 `theme.css` 是主题色、明暗变量与卡片质感，`base.css` 是全站基础样式，`performance.css` 只管最低动效档。
- **字体**:正文用 Inter。标题、页尾与加载画面的站名用团队自己的字体，网页版在 `frontend/src/assets/fonts/`，按 OFL 1.1 授权。中文、日文字体只含标题、按钮和导航用到的字，改这些文案后用 `pnpm test:title-font` 查缺字;`wordmark.woff2` 只含 Myriad 这几个字母，改站名时要重新生成。
- **图片**:小图标和 logo 的原图在 `frontend/raw/`,改完运行 `pnpm optimize:icons` 生成到 `frontend/public/`；角色形象包在 `frontend/public/figure/`。

安装教程正文在 `frontend/src/i18n/deployment/`,共享命令、官方链接与核对版本在 `frontend/src/content/deployment.ts`;部署板块的命令行与「教程核对版本」也读这一份。

教程按 2026-12-24 的 [Myriad v0.9.0](https://github.com/Myriad-You/Myriad/releases/tag/v0.9.0) 与部署器 1.0.8 核对。后续更新时须同时检查主仓库的 `docker-compose.yml`、`scripts/extra/deploy.sh`、`docs/deployment/DATA_LAYOUT.md`、`SETUP_BOOTSTRAP.md`、`BACKUP.md`、`PORTS.md`、`docs/development/UPGRADE_NOTES.md`(最低可升级版本) 和部署器实际输出。主仓库个别旧说明可能滞后，尤其是目录挂载、worker、端口、修改环境变量后的重建和备份范围。

Tapp 开发教程(应用板块的「阅读开发教程」)和安装教程共用 `frontend/src/components/landing/Guide.tsx`:三种语言的正文在 `frontend/src/i18n/tappGuide/`,命令、示例代码、文档链接与核对版本在 `frontend/src/content/tappGuide.ts`。窗口第一次打开时才加载。

改动示例代码或升级 `@myriad-you/tapp-cli` 后，要照教程重做一遍:用 `myriad-tapp init` 新建项目，换上教程里的文件，`check` 与 `pack` 都要通过，再装进对应版本的 Myriad 里确认页面和小组件能用。

独立运行时在 `frontend/src/services/remoteGenerator.ts`、`frontend/src/tapp-runtime/bootstrap.ts` 与 `frontend/src/components/landing/deploy/GeneratorFrame.tsx`。教程保留明确的核对版本；部署器版本与提交号则以打开时实际加载的远端包为准。上游新增宿主 API 或更改模块协议时，仍需更新这层运行时适配。
