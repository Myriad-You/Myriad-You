import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/**
 * functions/api 只在 Cloudflare 上运行；开发时把同名路径转发到 Docker Hub，
 * 本地才能完整走通部署器的「生成配置」。
 */
function registryProxy(rewrite) {
  return {
    target: 'https://hub.docker.com',
    changeOrigin: true,
    rewrite: url => `/v2/repositories/somekawahitomi/${rewrite(new URL(url, 'http://dev').searchParams)}`,
  }
}
const REGISTRY_PROXY = {
  '/api/image-tags': registryProxy(q =>
    `${encodeURIComponent(q.get('repo') ?? '')}/tags?page_size=100&ordering=-last_updated`),
  '/api/updater-digest': registryProxy(q =>
    `myriad-updater/tags/${encodeURIComponent(q.get('tag') ?? '')}`),
}

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  // 纯静态单页官网：无后端、无动态路由
  output: 'static',
  server: {
    port: 1102,
    host: true,
  },
  build: {
    inlineStylesheets: 'auto',
    // 产出 dist/index.html(file 格式),配合任意静态服务器直接托管
    format: 'file',
  },
  // 构建时下载字体并自托管，访客不会请求 Google Fonts
  fonts: [
    // 主体字体
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      fallbacks: [
        '-apple-system',
        'BlinkMacSystemFont',
        'Segoe UI',
        'sans-serif',
      ],
    },
    // 英文标题
    {
      provider: fontProviders.local(),
      name: 'Site Title',
      cssVariable: '--font-title',
      fallbacks: [],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/title.woff2'],
            // 只有一种粗细，写全范围免得浏览器再加粗
            weight: '100 900',
            style: 'normal',
            unicodeRange: ['U+20-7E', 'U+2019'],
          },
        ],
      },
    },
    // 中文、日文：标题用粗体，按钮和导航用常规体，各自只含用到的字；改了文案先跑 scripts/title-font.mjs
    {
      provider: fontProviders.local(),
      name: 'Site Title SC',
      cssVariable: '--font-title-zh',
      fallbacks: [],
      options: {
        variants: [
          { src: ['./src/assets/fonts/title-zh.woff2'], weight: '100 600', style: 'normal' },
          { src: ['./src/assets/fonts/title-zh-bold.woff2'], weight: '700 900', style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Site Title JP',
      cssVariable: '--font-title-ja',
      fallbacks: [],
      options: {
        variants: [
          { src: ['./src/assets/fonts/title-ja.woff2'], weight: '100 600', style: 'normal' },
          { src: ['./src/assets/fonts/title-ja-bold.woff2'], weight: '700 900', style: 'normal' },
        ],
      },
    },
    // 手写站名（加载画面与页脚），只含 Myriad 几个字母
    {
      provider: fontProviders.local(),
      name: 'Site Wordmark',
      cssVariable: '--font-wordmark',
      fallbacks: ['cursive'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/wordmark.woff2'], weight: '100 900', style: 'normal' },
        ],
      },
    },
  ],
  trailingSlash: 'never',
  vite: {
    plugins: [tailwindcss()],
    server: { proxy: REGISTRY_PROXY },
    resolve: {
      alias: {
        '@components': path.resolve(__dirname, './src/components'),
        '@lib': path.resolve(__dirname, './src/lib'),
      },
    },
    // Astro 6 / Vite 7: 客户端 Rollup 输出配置迁移到 environments.client
    environments: {
      client: {
        build: {
          rollupOptions: {
            output: {
              manualChunks: (id) => {
                // jsx-runtime 的模块 id 不一定带 node_modules/react/ 前缀，要单独列出
                if (
                  id.includes('node_modules/react/') ||
                  id.includes('node_modules/react-dom/') ||
                  id.includes('jsx-runtime')
                ) {
                  return 'react-vendor'
                }
              },
              // 优化文件名用于长期缓存
              chunkFileNames: 'assets/[name]-[hash].js',
              entryFileNames: 'assets/[name]-[hash].js',
              assetFileNames: 'assets/[name]-[hash].[ext]',
            },
          },
        },
      },
    },
    build: {
      cssCodeSplit: true,
      minify: 'terser',
      terserOptions: {
        compress: {
          // eslint-disable-next-line node/prefer-global/process
          drop_console: process.env.NODE_ENV === 'production',
          drop_debugger: true,
          passes: 2,
        },
        mangle: {
          safari10: true,
        },
      },
      assetsInlineLimit: 4096,
      // 启用 gzip 和 brotli 压缩报告
      reportCompressedSize: true,
      chunkSizeWarningLimit: 1000,
    },
  },
})
