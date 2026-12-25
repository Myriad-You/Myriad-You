/**
 * GET /api/github-meta
 *
 * 官网首屏的「最新版本 / Star 数」。访客浏览器直连 api.github.com 在部分
 * 网络下很慢，且匿名限流按访客 IP 计；改由边缘节点出站并缓存 10 分钟。
 * 返回 { version, publishedAt, releaseUrl, stars }，取不到的字段为 null。
 *
 * 边缘节点的出口 IP 与许多站点共用，也会被 GitHub 限流，所以另存一份上次查到的
 * 结果：哪一项这次没取到，就先用上次的，一分钟后再试。
 */
import { jsonResponse, withEdgeCache } from '../lib/docker-hub'

const REPO_API = 'https://api.github.com/repos/Myriad-You/Myriad'
const HEADERS = {
  'accept': 'application/vnd.github+json',
  // GitHub API 要求带 User-Agent
  'user-agent': 'myriad-official-site',
}

// 页面最多等 6 秒，之后还要留时间给它直连 GitHub
const TIMEOUT_MS = 3500
const FRESH_SECONDS = 600
const RETRY_SECONDS = 60
const KEEP_SECONDS = 30 * 24 * 60 * 60

async function readJson(url) {
  try {
    const response = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(TIMEOUT_MS) })
    return response.ok ? await response.json() : null
  } catch {
    return null
  }
}

async function readStars() {
  const repo = await readJson(REPO_API)
  return typeof repo?.stargazers_count === 'number' ? { stars: repo.stargazers_count } : null
}

async function readRelease() {
  const release = await readJson(`${REPO_API}/releases/latest`)
  if (!release?.tag_name) return null
  return {
    version: release.tag_name,
    publishedAt: release.published_at || null,
    releaseUrl: release.html_url || null,
  }
}

export async function onRequestGet(context) {
  return withEdgeCache(context, async () => {
    const lastKey = new Request(new URL('/api/github-meta/last', context.request.url))
    const [stars, release] = await Promise.all([readStars(), readRelease()])
    const complete = Boolean(stars && release)

    const last = complete ? null : await caches.default.match(lastKey)
    const meta = {
      version: null,
      publishedAt: null,
      releaseUrl: null,
      stars: null,
      ...(last && await last.json()),
      ...release,
      ...stars,
    }
    if (meta.version === null && meta.stars === null) {
      return jsonResponse({ error: 'GitHub unavailable' }, { status: 502 })
    }

    if (stars || release) {
      context.waitUntil(caches.default.put(lastKey, jsonResponse(meta, { cacheSeconds: KEEP_SECONDS })))
    }
    return jsonResponse(meta, { cacheSeconds: complete ? FRESH_SECONDS : RETRY_SECONDS })
  })
}
