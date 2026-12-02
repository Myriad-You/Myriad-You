# Myriad 官网(myriad-you)

Myriad 的官方静态网站 —— 单页、纯静态、零后端依赖。

`frontend/` 源自 Myriad 主仓库前端，沿用主程序的设计语言(壁纸取色联动、玻璃表面令牌、花体大标题、小组件卡片、右上角控制岛、明暗主题、分级动效),剥离了全部后端耦合，做成一张滚动的落地页:

- **首屏本身就是一张 Myriad 主页**:花体大标题压在站长名片身后，下方是标准 16×4 小组件网格 —— 左半是介绍卡(标题、简介、开始部署 / GitHub),右半是问候、天气、角色 Arael、11 个平台、最新版本与安装部署器。平板 8 列、手机 4 列时自动重排。
- 往下依次是:**产品巡览**(主仓库 README 的真实录屏，按语言与明暗切换)、**平台**、**界面**(可现场切换全站卡片质感，并显示从当前壁纸提取的配色)、**更多能力**、**部署**(三步走、部署器与完整教程入口、命令行安装)、**社区**与页脚。
- 页头导航岛与控制岛同一套材质，随滚动高亮当前板块；滚出首屏后壁纸罩上一层柔纱，正文更好读。
- 无业务路由、无登录、无 Myriad 后端依赖;主程序的其他页面(Library / Brew / Reports / Config / Tapp 等)不在官网中。
- 「安装部署教程」提供从服务器准备、配置生成、首次初始化到 HTTPS、旧站升级和整站备份的步骤，支持中文、英文和日文。
- 「Myriad 安装部署器」通过轻量独立运行时加载官方 [com.myriad.config-generator](https://github.com/Myriad-You/tapp-store/tree/main/apps/com.myriad.config-generator)。每次打开先读取 `tapp-store/main` 的提交 SHA，再从同一提交下载目录、manifest、页面、样式、模块与词典。官网不再运行内置的生成器副本；上游保持接口兼容时，无需更新或重新发布官网就能使用新版。
- 远端应用只在没有同源权限的 sandbox iframe 内运行。宿主提供 CommonJS、语言与主题、通知、浏览器文件下载及固定的公共版本查询接口，应用无法读写官网 DOM、cookie 或存储。语言和主题变化不重建正在填写的表单。GitHub 不可达、资源不一致或新增未支持的能力时会显示重试与官方说明入口。
- 加载部署器需要访问 GitHub；镜像版本查询会使用 Docker Hub 和 GitHub Release。网络受限时可按官方说明手动填写已发布的版本。配置包含凭据，请保存在可信设备上，不要公开分享。
- 首屏的最新版本与 Star 数优先请求同源 `/api/github-meta`(Cloudflare Pages Function，边缘缓存 10 分钟),本地开发或没有 Functions 的托管直连 GitHub API；都取不到时回落到 `content/landing.ts` 的 `releaseFallback`,此时不会称其为「最新」。
- 天气(open-meteo)与一言(hitokoto)小组件直连公共 API,无需任何服务端。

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

- **板块结构**(顺序、图标、链接、平台与能力列表、录屏尺寸)在 `frontend/src/content/landing.ts`;品牌、名片、壁纸、页脚备案号与发布倒计时在 `frontend/src/content/site.ts`。
- **文案**在 `frontend/src/i18n/site/`(`zh-CN` / `en-US` / `ja-JP`,类型见 `types.ts`);主程序沿用下来的通用文案(问候语、控制岛等)仍在 `frontend/src/i18n/` 各语言文件。
- **页面组件**在 `frontend/src/components/landing/`,样式集中在同目录的 `landing.css`(类名统一 `lp-` 前缀，卡片一律用 `.glass` 表面令牌)。
- **发布倒计时**:把 `content/site.ts` 的 `releaseConfig.targetDate` 改到下一次发布时刻，首屏的版本格会在那之前显示倒计时，过了时间自动改回最新版本号。
- **产品录屏**在 `frontend/public/showcase/`,由 `pnpm sync:showcase` 从主仓库 `docs/assets/readme` 的固定提交同步(三种语言 × 明暗，约 16MB),并为每段动图生成一张静帧，用于「减少动态效果」、最低动效档、暂停按钮和加载占位。主仓库重录后，修改 `scripts/sync-showcase.mjs` 里的 `MEDIA_REF` 再运行一次，检查生成的静帧。
- 壁纸、头像与角色立绘等静态资源位于 `frontend/public/`(`logo.webp` 由 `raw/logo.webp` 生成，见 `scripts/optimize-icons.mjs`)。

安装教程正文在 `frontend/src/i18n/deployment/`,共享命令、官方链接与核对版本在 `frontend/src/content/deployment.ts`;部署板块的命令行与「教程核对版本」也读这一份。

教程按 2026-10-01 的 [Myriad v0.6.1](https://github.com/Myriad-You/Myriad/releases/tag/v0.6.1) 与部署器 1.0.6 核对。后续更新时须同时检查主仓库的 `docker-compose.yml`、`scripts/extra/deploy.sh`、`docs/deployment/DATA_LAYOUT.md`、`SETUP_BOOTSTRAP.md`、`BACKUP.md` 和部署器实际输出。主仓库个别旧说明可能滞后，尤其是目录挂载、worker、端口、修改环境变量后的重建和备份范围。

独立运行时在 `frontend/src/services/remoteGenerator.ts`、`frontend/src/tapp-runtime/bootstrap.ts` 与 `frontend/src/components/ConfigGeneratorModal.tsx`。教程保留明确的核对版本；部署器版本与提交号则以打开时实际加载的远端包为准。上游新增宿主 API 或更改模块协议时，仍需更新这层运行时适配。
