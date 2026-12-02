/**
 * GET /api/github-meta
 *
 * 官网首屏的「最新版本 / Star 数」。访客浏览器直连 api.github.com 在部分
 * 网络下很慢，且匿名限流按访客 IP 计；改由边缘节点出站并缓存 10 分钟。
 * 返回 { version, publishedAt, releaseUrl, stars }，取不到的字段为 null。
 */
import { jsonResponse, withEdgeCache } from '../lib/docker-hub'

const REPO_API = 'https://api.github.com/repos/Myriad-You/Myriad'
const HEADERS = {
  'accept': 'application/vnd.github+json',
  // GitHub API 要求带 User-Agent
  'user-agent': 'myriad-official-site',
}

async function readJson(url) {
  const response = await fetch(url, { headers: HEADERS })
  return response.ok ? response.json() : null
}

export async function onRequestGet(context) {
  return withEdgeCache(context, async () => {
    try {
      const [repo, release] = await Promise.all([
        readJson(REPO_API),
        readJson(`${REPO_API}/releases/latest`),
      ])
      if (!repo && !release) {
        return jsonResponse({ error: 'GitHub unavailable' }, { status: 502 })
      }
      return jsonResponse(
        {
          version: (release && release.tag_name) || null,
          publishedAt: (release && release.published_at) || null,
          releaseUrl: (release && release.html_url) || null,
          stars: repo && typeof repo.stargazers_count === 'number'
            ? repo.stargazers_count
            : null,
        },
        { cacheSeconds: 600 },
      )
    } catch (err) {
      return jsonResponse(
        { error: String((err && err.message) || err) },
        { status: 502 },
      )
    }
  })
}
