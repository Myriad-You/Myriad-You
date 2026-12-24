/**
 * 镜像版本查询的共享访问层（Cloudflare Pages Functions）。
 *
 * 先问 Docker Hub 的公共 API；它按出口 IP 限流，而 Cloudflare 的出口由许多站点共用，
 * 经常直接返回 429，这时换一处问：
 *   - tag 列表：镜像仓库接口（docker pull 用的那个），列 tag 不限次数；
 *   - digest：Google 的 Docker Hub 镜像源。镜像仓库的 manifest 同样按 IP 限次，在这里不可用。
 * 成功的响应在边缘缓存。
 */

const NAMESPACE = 'somekawahitomi'
const HUB = `https://hub.docker.com/v2/repositories/${NAMESPACE}`
const REGISTRY = `https://registry-1.docker.io/v2/${NAMESPACE}`
const MIRROR = `https://mirror.gcr.io/v2/${NAMESPACE}`

// 页面最多等 12 秒，三次请求加起来要在这之内
const TIMEOUT_MS = 3500

/** 多架构镜像要的是索引的 digest，必须在 Accept 里声明能接受索引 */
const MANIFEST_TYPES = [
  'application/vnd.oci.image.index.v1+json',
  'application/vnd.docker.distribution.manifest.list.v2+json',
  'application/vnd.oci.image.manifest.v1+json',
  'application/vnd.docker.distribution.manifest.v2+json',
].join(', ')

export function jsonResponse(data, { status = 200, cacheSeconds = 0 } = {}) {
  const headers = { 'content-type': 'application/json; charset=utf-8' }
  headers['cache-control'] = cacheSeconds > 0
    ? `public, max-age=${cacheSeconds}`
    : 'no-store'
  return new Response(JSON.stringify(data), { status, headers })
}

async function request(source, url, init = {}) {
  const response = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) })
  if (!response.ok) throw new Error(`${source} responded ${response.status}`)
  return response
}

async function fetchHub(path) {
  const response = await request('Docker Hub', `${HUB}/${path}`, { headers: { accept: 'application/json' } })
  return response.json()
}

async function fetchRegistryTags(repo) {
  const scope = `repository:${NAMESPACE}/${repo}:pull`
  const auth = await request(
    'Docker auth',
    `https://auth.docker.io/token?service=registry.docker.io&scope=${encodeURIComponent(scope)}`,
  )
  const { token } = await auth.json()
  const response = await request('Docker registry', `${REGISTRY}/${repo}/tags/list?n=1000`, {
    headers: { authorization: `Bearer ${token}` },
  })
  return response.json()
}

/** 依次尝试，全部失败时把每一处的原因都带上 */
async function firstOf(...sources) {
  const reasons = []
  for (const source of sources) {
    try {
      return await source()
    } catch (err) {
      reasons.push(String((err && err.message) || err))
    }
  }
  throw new Error(reasons.join('; '))
}

/** 某个镜像的 tag 列表，形状同 Docker Hub：[{ name }] */
export function listTags(repo) {
  return firstOf(
    async () => {
      const { results } = await fetchHub(`${repo}/tags?page_size=100&ordering=-last_updated`)
      if (!Array.isArray(results)) throw new Error('Docker Hub returned no tags')
      return results
    },
    async () => {
      const { tags } = await fetchRegistryTags(repo)
      if (!Array.isArray(tags)) throw new Error('Docker registry returned no tags')
      return tags.map((name) => ({ name }))
    },
  )
}

/** 某个 tag 的 digest，形状同 Docker Hub：{ digest, images } */
export function readTag(repo, tag) {
  const name = encodeURIComponent(tag)
  return firstOf(
    async () => {
      const { digest, images } = await fetchHub(`${repo}/tags/${name}`)
      return { digest: digest || null, images: images || [] }
    },
    async () => {
      const response = await request('Docker Hub mirror', `${MIRROR}/${repo}/manifests/${name}`, {
        headers: { accept: MANIFEST_TYPES },
      })
      const digest = response.headers.get('docker-content-digest')
      if (!digest) throw new Error('Docker Hub mirror returned no digest')
      return { digest, images: [] }
    },
  )
}

/** 命中边缘缓存则直接返回；未命中时执行 produce() 并异步写缓存 */
export async function withEdgeCache(context, produce) {
  const cacheKey = new Request(context.request.url, { method: 'GET' })
  const cached = await caches.default.match(cacheKey)
  if (cached) return cached

  const response = await produce()
  if (response.status === 200) {
    context.waitUntil(caches.default.put(cacheKey, response.clone()))
  }
  return response
}
