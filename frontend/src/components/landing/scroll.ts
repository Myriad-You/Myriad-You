/**
 * 页内跳转：平滑滚动到板块，并把焦点交给板块本身（读屏与键盘用户能接着往下读）。
 * 最低动效档与「减少动态效果」下直接跳转。
 */

export function prefersInstantScroll(): boolean {
  if (typeof window === 'undefined') return true
  return (
    document.documentElement.dataset.perfMode === 'exlight' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function scrollToSection(id: string): void {
  const target = document.getElementById(id)
  if (!target) return
  target.scrollIntoView({
    behavior: prefersInstantScroll() ? 'auto' : 'smooth',
    block: 'start',
  })
  target.focus({ preventScroll: true })
  // 更新地址栏锚点但不新增历史记录，方便直接分享到具体板块
  history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`)
}

/** 锚点链接的点击处理：保留中键 / 修饰键的新标签页行为 */
export function handleAnchorClick(
  event: React.MouseEvent<HTMLAnchorElement>,
  id: string,
  after?: () => void,
): void {
  if (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return
  }
  event.preventDefault()
  scrollToSection(id)
  after?.()
}
