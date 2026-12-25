import type { MouseEvent, PointerEvent, RefCallback } from 'react'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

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

    const lastId = elements[elements.length - 1].id
    const intersecting = new Set<string>()
    let reachedLast = false
    const update = () =>
      setActive(ids.find((id) => intersecting.has(id)) ?? (reachedLast ? lastId : null))

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target.id)
          else intersecting.delete(entry.target.id)
        }
        update()
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    elements.forEach((el) => observer.observe(el))

    // 最后一个板块很矮，跳过去时够不到观察带；它下面只剩页脚，顶边越过观察带就算到了
    const lastObserver = new IntersectionObserver(
      ([entry]) => {
        reachedLast = entry.isIntersecting
        update()
      },
      { rootMargin: '100000px 0px -55% 0px' },
    )
    lastObserver.observe(elements[elements.length - 1])

    return () => {
      observer.disconnect()
      lastObserver.disconnect()
    }
  }, [ids])

  return active
}

/**
 * 会滑动的选中底块：导航、产品巡览标签、质感选项共用。
 * 把 indicatorRef 放进相对定位的列表里，每一项用 itemRef(key) 登记；
 * 选中项变化时底块滑过去，没有选中项时原地淡出，再次出现时直接就位、不从旧处滑来。
 * 字体加载、换语言、改窗口宽度引起的尺寸变化也会重新对齐。
 *
 * 选中项里可以有一块随选中展开的 [data-grow]：底块直接按展开完的位置走，
 * 不追着展开过程一帧帧改目标。
 */
export function useSlidingIndicator<Key extends string, List extends HTMLElement>(
  active: Key | null,
) {
  const listRef = useRef<List>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const items = useRef(new Map<Key, HTMLElement>())

  const getItem = useCallback((key: Key) => items.current.get(key), [])
  const itemRef = useCallback(
    (key: Key): RefCallback<HTMLElement> => (node) => {
      if (node) items.current.set(key, node)
      else items.current.delete(key)
    },
    [],
  )

  useLayoutEffect(() => {
    const list = listRef.current
    const indicator = indicatorRef.current
    if (!list || !indicator) return
    const item = active === null ? undefined : items.current.get(active)
    if (!item) {
      delete indicator.dataset.shown
      return
    }

    const grown = (node: HTMLElement) =>
      node.querySelector('[data-grow]')?.getBoundingClientRect().width ?? 0
    const align = () => {
      let left = item.offsetLeft
      for (const node of items.current.values()) {
        if (node.offsetLeft < item.offsetLeft) left -= grown(node)
      }
      const width =
        item.offsetWidth - grown(item) + (item.querySelector('[data-grow]')?.scrollWidth ?? 0)
      indicator.style.width = `${Math.round(width)}px`
      indicator.style.height = `${item.offsetHeight}px`
      indicator.style.transform = `translate(${Math.round(left)}px, ${item.offsetTop}px)`
    }
    if (indicator.dataset.shown) {
      align()
    } else {
      indicator.style.transition = 'none'
      align()
      // 读一次布局，让上面的位置先落定，再恢复过渡
      void indicator.offsetWidth
      indicator.style.transition = ''
      indicator.dataset.shown = 'true'
    }

    const observer = new ResizeObserver(align)
    observer.observe(list)
    for (const node of items.current.values()) observer.observe(node)
    return () => observer.disconnect()
  }, [active])

  return { listRef, indicatorRef, itemRef, getItem }
}

export type HeaderPlace = 'top' | 'hero' | 'past'

/** 页头所处的位置：页面最顶部 / 首屏中途 / 已滚过首屏 */
export function useHeaderPlace(): HeaderPlace {
  const [place, setPlace] = useState<HeaderPlace>('top')
  useEffect(() => {
    const update = () => {
      const hero = document.querySelector('.lp-hero')
      // 80px：页头连同上边距的高度，首屏底边越过它才算滚过
      if (!hero || hero.getBoundingClientRect().bottom <= 80) setPlace('past')
      else setPlace(window.scrollY < 24 ? 'top' : 'hero')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return place
}

/** 复制文本；结果保留两秒，给按钮换字用 */
export function useCopy() {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = useCallback(async (text: string): Promise<boolean> => {
    let result: 'copied' | 'failed' = 'copied'
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      result = 'failed'
    }
    setState(result)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(setState, 2000, 'idle')
    return result === 'copied'
  }, [])

  return { state, copy }
}

/**
 * 点窗口外面的遮罩就关闭，把返回值摊到 <dialog> 上。
 * 按下和松开都在遮罩上才算：从窗口里拖选文字拖到外面不关。
 */
export function useBackdropClose(onClose: () => void) {
  const pressed = useRef(false)

  return {
    onPointerDown: (event: PointerEvent<HTMLDialogElement>) => {
      pressed.current = event.target === event.currentTarget
    },
    onClick: (event: MouseEvent<HTMLDialogElement>) => {
      if (pressed.current && event.target === event.currentTarget) onClose()
    },
  }
}
