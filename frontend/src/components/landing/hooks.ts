import type { CSSProperties } from 'react'
import { useEffect, useMemo, useState } from 'react'
import { useResolvedTitleColor, useTitleFont } from '../../hooks/useTitleFont'

/**
 * 花体装饰字的字体与颜色，与主页大标题同源（标题字体设置 + 自适应标题色），
 * 以 CSS 变量下发给整页的 .lp-heading__script / .lp-hero__script / 页脚签名。
 */
export function useScriptVars(): CSSProperties {
  const { currentFont } = useTitleFont()
  const color = useResolvedTitleColor()
  return useMemo(
    () =>
      ({
        '--lp-script-font': currentFont.family,
        '--lp-script-color': color,
      }) as CSSProperties,
    [currentFont.family, color],
  )
}

/**
 * 当前处于视口中线附近的板块 id（导航岛高亮用）。
 * 观察带取视口 40%–45% 的一条窄缝，任何时刻至多命中一个板块。
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (elements.length === 0) return

    const intersecting = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target.id)
          else intersecting.delete(entry.target.id)
        }
        setActive(ids.find((id) => intersecting.has(id)) ?? null)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  return active
}

/**
 * 滚出首屏后，给壁纸罩上一层柔纱（#bg-veil，见 AppLayout），
 * 让正文板块在壁纸之上依然好读；回到首屏则完全揭开。
 * 只改这一层的 opacity：它在 contain:strict 的背景容器里，逐帧写入很便宜。
 */
export function useScrollVeil(): void {
  useEffect(() => {
    const veil = document.getElementById('bg-veil')
    if (!veil) return

    let frame = 0
    const update = () => {
      frame = 0
      const viewport = window.innerHeight || 1
      const progress = (window.scrollY - viewport * 0.3) / (viewport * 0.6)
      veil.style.opacity = String(Math.min(1, Math.max(0, progress)))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
      veil.style.opacity = ''
    }
  }, [])
}
