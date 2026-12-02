/**
 * 主仓库的公开元信息：最新发布版本与 Star 数
 *
 * 取数顺序（全部失败也不影响页面，只是回落到 releaseFallback）：
 *   1. 同源 /api/github-meta —— Cloudflare Pages Function，边缘缓存 10 分钟，
 *      大陆网络与 GitHub 匿名限流都更友好；
 *   2. 浏览器直连 api.github.com（本地开发、或部署在没有 Functions 的静态托管时）。
 * 结果在会话内缓存 30 分钟（sessionStorage），同一页面多处订阅只请求一次。
 */

import { useEffect, useState } from 'react'
import { projectLinks, releaseFallback } from '../content/landing'

export interface GithubMeta {
  version: string
  publishedAt: string | null
  releaseUrl: string
  stars: number | null
  /** true = 来自 GitHub 的实时数据；false = 离线兜底 */
  live: boolean
}

const STORAGE_KEY = 'myriad-site:github-meta'
const TTL_MS = 30 * 60 * 1000
const TIMEOUT_MS = 6000
const REPO_API = 'https://api.github.com/repos/Myriad-You/Myriad'

const FALLBACK: GithubMeta = {
  version: releaseFallback.version,
  publishedAt: releaseFallback.publishedAt,
  releaseUrl: projectLinks.releases,
  stars: null,
  live: false,
}

let current: GithubMeta = readCache() ?? FALLBACK
let inflight: Promise<void> | null = null
const listeners = new Set<(meta: GithubMeta) => void>()

function readCache(): GithubMeta | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const { at, meta } = JSON.parse(raw) as { at: number, meta: GithubMeta }
    if (Date.now() - at > TTL_MS || !meta?.version) return null
    return meta
  } catch {
    return null
  }
}

function writeCache(meta: GithubMeta) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ at: Date.now(), meta }))
  } catch {
    // 隐私模式 / 存储被禁用：只保留内存结果
  }
}

async function getJson(url: string, signal: AbortSignal): Promise<any> {
  const response = await fetch(url, {
    signal,
    headers: { accept: 'application/json' },
  })
  if (!response.ok) throw new Error(`${url} responded ${response.status}`)
  // 静态托管的 SPA 回退会把未知路径返回成 index.html
  if (!response.headers.get('content-type')?.includes('json')) {
    throw new Error(`${url} did not return JSON`)
  }
  return response.json()
}

function normalize(data: {
  version?: unknown
  publishedAt?: unknown
  releaseUrl?: unknown
  stars?: unknown
}): GithubMeta | null {
  const version =
    typeof data.version === 'string' && data.version ? data.version : null
  const stars = typeof data.stars === 'number' ? data.stars : null
  if (!version && stars === null) return null
  // 只拿到 Star 数时，版本仍用兜底值且不标记为实时
  if (!version) return { ...FALLBACK, stars }
  return {
    version,
    publishedAt: typeof data.publishedAt === 'string' ? data.publishedAt : null,
    releaseUrl:
      typeof data.releaseUrl === 'string' &&
      data.releaseUrl.startsWith('https://github.com/')
        ? data.releaseUrl
        : projectLinks.releases,
    stars,
    live: true,
  }
}

async function fromEdge(signal: AbortSignal): Promise<GithubMeta | null> {
  return normalize(await getJson('/api/github-meta', signal))
}

async function fromGithub(signal: AbortSignal): Promise<GithubMeta | null> {
  const [repo, release] = await Promise.allSettled([
    getJson(REPO_API, signal),
    getJson(`${REPO_API}/releases/latest`, signal),
  ])
  const repoData = repo.status === 'fulfilled' ? repo.value : null
  const releaseData = release.status === 'fulfilled' ? release.value : null
  return normalize({
    stars: repoData?.stargazers_count,
    version: releaseData?.tag_name,
    publishedAt: releaseData?.published_at,
    releaseUrl: releaseData?.html_url,
  })
}

function publish(meta: GithubMeta) {
  current = meta
  listeners.forEach((listener) => listener(meta))
}

/** 拉取一次（会话内已有实时数据则跳过） */
export function loadGithubMeta(): Promise<void> {
  if (current.live || inflight) return inflight ?? Promise.resolve()

  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS)
  inflight = (async () => {
    let meta: GithubMeta | null = null
    // 开发服务器不运行 Pages Functions，直接走直连
    if (!import.meta.env.DEV) {
      try {
        meta = await fromEdge(controller.signal)
      } catch {
        // 继续尝试直连
      }
    }
    if (!meta?.live && !controller.signal.aborted) {
      try {
        meta = (await fromGithub(controller.signal)) ?? meta
      } catch {
        // 保持兜底
      }
    }
    if (meta) {
      publish(meta)
      if (meta.live) writeCache(meta)
    }
  })().finally(() => {
    window.clearTimeout(timer)
    inflight = null
  })
  return inflight
}

/** 订阅主仓库元信息；首帧返回缓存或兜底，拉取完成后自动更新 */
export function useGithubMeta(): GithubMeta {
  const [meta, setMeta] = useState(current)

  useEffect(() => {
    listeners.add(setMeta)
    setMeta(current)
    void loadGithubMeta()
    return () => {
      listeners.delete(setMeta)
    }
  }, [])

  return meta
}
