/** 最低动效档或系统开启「减少动态效果」：所有切换直接到终态 */
export function prefersInstantMotion(): boolean {
  if (typeof window === 'undefined') return true
  return (
    document.documentElement.dataset.perfMode === 'exlight' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}
