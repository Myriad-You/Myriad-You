import type { RefCallback } from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'

type Callback = (visible: boolean) => void

const callbacks = new WeakMap<Element, Callback>()
const observers = new Map<string, IntersectionObserver>()

/** 参数相同的元素共用一个 IntersectionObserver */
function observe(element: Element, threshold: number, rootMargin: string, callback: Callback) {
  const key = `${threshold}:${rootMargin}`
  let observer = observers.get(key)
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => callbacks.get(entry.target)?.(entry.isIntersecting)),
      { threshold, rootMargin },
    )
    observers.set(key, observer)
  }
  callbacks.set(element, callback)
  observer.observe(element)
  return () => {
    callbacks.delete(element)
    observer.unobserve(element)
  }
}

interface InViewOptions {
  threshold?: number
  rootMargin?: string
  /** 只触发一次，出现后不再观察 */
  once?: boolean
}

/** 元素是否在视口里 */
export function useInView<T extends Element>({
  threshold = 0,
  rootMargin = '0px',
  once = false,
}: InViewOptions = {}): { ref: RefCallback<T>, isVisible: boolean } {
  const [isVisible, setIsVisible] = useState(false)
  const stop = useRef<(() => void) | null>(null)
  const done = useRef(false)

  const ref = useCallback((element: T | null) => {
    stop.current?.()
    stop.current = null
    if (!element || done.current) return
    stop.current = observe(element, threshold, rootMargin, (visible) => {
      setIsVisible(visible)
      if (visible && once) {
        done.current = true
        stop.current?.()
        stop.current = null
      }
    })
  }, [threshold, rootMargin, once])

  useEffect(() => () => stop.current?.(), [])

  return { ref, isVisible }
}
