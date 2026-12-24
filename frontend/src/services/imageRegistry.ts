/**
 * Docker Hub refuses cross-origin reads, so browsers cannot query it directly.
 * The site's own Pages Functions (functions/api) forward these two fixed lookups;
 * the dev server proxies the same paths (astro.config.mjs).
 */
const repositories = new Set(['myriad-backend', 'myriad-frontend', 'myriad-proxy', 'myriad-updater'])

/** The generator is remote code: rebuild the URL here from checked values only. */
function registryPath(name: unknown, params: Record<string, unknown>): string {
  const { repo, tag } = params
  if (name === 'dockerHubTags' && typeof repo === 'string' && repositories.has(repo)) {
    return `/api/image-tags?repo=${repo}`
  }
  if (name === 'dockerHubTag' && repo === 'myriad-updater' &&
    typeof tag === 'string' && /^\w[\w.-]{0,127}$/.test(tag)) {
    return `/api/updater-digest?tag=${encodeURIComponent(tag)}`
  }
  throw new Error('PUBLIC_QUERY_NOT_ALLOWED')
}

export async function queryImageRegistry(
  name: unknown, params: Record<string, unknown>, signal: AbortSignal,
): Promise<unknown> {
  const response = await fetch(registryPath(name, params), {
    credentials: 'omit',
    redirect: 'error',
    headers: { Accept: 'application/json' },
    signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
  })
  if (!response.ok) throw new Error('PUBLIC_QUERY_FAILED')
  return await response.json() as unknown
}
