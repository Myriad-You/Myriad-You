/**
 * 自定义滚动条
 *
 * 原生滚动条全站隐藏（见 base.css），避免弹窗开合时页面左右跳动。
 * 轨道占视口高度的 30%，滚动时从右侧滑入，停下 1.5 秒后滑出；可以拖拽。
 * 只在桌面端渲染，触屏和窄屏用系统自己的。
 */

import type { MouseEvent as ReactMouseEvent } from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'

const TRACK_HEIGHT_RATIO = 0.3
const MIN_THUMB_HEIGHT = 40
/** scrollHeight 会触发布局计算，隔一会儿才重新读 */
const HEIGHT_CACHE_MS = 500
/** 松手后先不动滑块，再用一段过渡对齐到真实位置 */
const DRAG_SETTLE_MS = 1000
const DRAG_ALIGN_MS = 600

const narrow = window.matchMedia('(max-width: 767px)')
const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches
const startedNarrow = narrow.matches

export default function CustomScrollbar() {
  const [isNarrow, setIsNarrow] = useState(startedNarrow)

  useEffect(() => {
    const onChange = (event: MediaQueryListEvent) => setIsNarrow(event.matches)
    narrow.addEventListener('change', onChange)
    return () => narrow.removeEventListener('change', onChange)
  }, [])

  return isTouch || startedNarrow || isNarrow ? null : <Scrollbar />
}

const scrollableHeight = () => document.documentElement.scrollHeight - window.innerHeight

function Scrollbar() {
  const [isDragging, setIsDragging] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isScrolling, setIsScrolling] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  const thumbRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)
  const dragStart = useRef({ scrollY: 0, clientY: 0 })
  const dragEndedAt = useRef(0)
  const pageHeight = useRef({ value: 0, readAt: 0 })

  const updateThumb = useCallback(() => {
    const thumb = thumbRef.current
    if (!thumb || draggingRef.current) return

    const now = Date.now()
    const sinceDrag = now - dragEndedAt.current
    if (sinceDrag < DRAG_SETTLE_MS) return

    if (now - pageHeight.current.readAt > HEIGHT_CACHE_MS) {
      pageHeight.current = { value: document.documentElement.scrollHeight, readAt: now }
    }
    const viewport = window.innerHeight
    const scrollable = pageHeight.current.value - viewport
    if (scrollable <= 0) {
      setIsVisible(false)
      return
    }

    const track = viewport * TRACK_HEIGHT_RATIO
    const height = Math.max(MIN_THUMB_HEIGHT, track * (viewport / pageHeight.current.value))
    const progress = Math.max(0, Math.min(1, window.scrollY / scrollable))

    thumb.style.transition =
      sinceDrag < DRAG_SETTLE_MS + DRAG_ALIGN_MS
        ? 'top 0.6s cubic-bezier(0.4, 0, 0.2, 1), height 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
        : 'none'
    thumb.style.height = `${height}px`
    thumb.style.top = `${progress * (track - height)}px`
  }, [])

  // 滚动、改窗口大小时每帧最多更新一次；页面内容变高变矮时稍后更新
  useEffect(() => {
    let frame = 0
    let timer = 0
    const nextFrame = () => {
      frame ||= requestAnimationFrame(() => {
        frame = 0
        updateThumb()
      })
    }
    const soon = () => {
      timer ||= window.setTimeout(() => {
        timer = 0
        updateThumb()
      }, 100)
    }

    nextFrame()
    window.addEventListener('scroll', nextFrame, { passive: true })
    window.addEventListener('resize', nextFrame, { passive: true })
    const observer = new ResizeObserver(soon)
    observer.observe(document.documentElement)

    return () => {
      window.removeEventListener('scroll', nextFrame)
      window.removeEventListener('resize', nextFrame)
      observer.disconnect()
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [updateThumb])

  // 滚动时显示；鼠标停在上面或正在拖拽时不收起
  useEffect(() => {
    let hideTimer = 0
    let scrollTimer = 0
    const hideAfter = (ms: number) => {
      clearTimeout(hideTimer)
      hideTimer = window.setTimeout(() => {
        if (!isDragging && !isHovering) setIsVisible(false)
      }, ms)
    }
    const onScroll = () => {
      setIsVisible(true)
      setIsScrolling(true)
      clearTimeout(scrollTimer)
      scrollTimer = window.setTimeout(setIsScrolling, 100, false)
      hideAfter(1500)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    if (scrollableHeight() > 0) {
      setIsVisible(true)
      hideAfter(2000)
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      clearTimeout(hideTimer)
      clearTimeout(scrollTimer)
    }
  }, [isDragging, isHovering])

  const startDrag = (event: ReactMouseEvent) => {
    event.preventDefault()
    draggingRef.current = true
    dragStart.current = { scrollY: window.scrollY, clientY: event.clientY }
    setIsDragging(true)
  }

  useEffect(() => {
    if (!isDragging) return
    const { style } = document.body

    const onMove = (event: MouseEvent) => {
      const thumb = thumbRef.current
      if (!thumb) return
      const scrollable = scrollableHeight()
      const travel =
        window.innerHeight * TRACK_HEIGHT_RATIO - Number.parseFloat(thumb.style.height || '0')
      const moved = (event.clientY - dragStart.current.clientY) / travel
      const top = Math.max(0, Math.min(dragStart.current.scrollY + moved * scrollable, scrollable))

      document.documentElement.scrollTop = top
      thumb.style.top = `${(top / scrollable) * travel}px`
    }
    const onUp = () => {
      dragEndedAt.current = Date.now()
      draggingRef.current = false
      setIsDragging(false)
    }

    style.cursor = 'grabbing'
    style.userSelect = 'none'
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
    document.addEventListener('mouseleave', onUp)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onUp)
      style.cursor = ''
      style.userSelect = ''
    }
  }, [isDragging])

  if (scrollableHeight() <= 0) return null

  const noBlur = document.documentElement.dataset.perfMode === 'exlight'
  const trackTint = isDragging ? 20 : isScrolling ? 15 : isHovering ? 12 : 8
  const trackScale = isDragging ? 1.15 : isScrolling ? 1.08 : isHovering ? 1.05 : 1

  return (
    <div
      className="fixed right-4 w-2.5 z-9999 hidden md:block pointer-events-none"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      style={{
        height: `${window.innerHeight * TRACK_HEIGHT_RATIO}px`,
        top: '50%',
        transform: isVisible
          ? 'translateY(-50%) translateX(0px) scale(1)'
          : 'translateY(-50%) translateX(60px) scale(0.8)',
        opacity: isVisible ? 1 : 0,
        // 滑入带一点回弹，滑出平滑
        transition: isVisible
          ? 'opacity 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
          : 'opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
    >
      <div
        className="absolute inset-0 rounded-full"
        style={{
          backgroundColor: `color-mix(in srgb, var(--color-primary) ${trackTint}%, transparent)`,
          backdropFilter: noBlur ? 'none' : isDragging || isScrolling ? 'blur(10px)' : 'blur(6px)',
          boxShadow: isDragging
            ? 'inset 0 0 24px color-mix(in srgb, var(--color-primary) 15%, transparent)'
            : isScrolling
              ? 'inset 0 0 14px color-mix(in srgb, var(--color-primary) 8%, transparent)'
              : 'none',
          transform: `scaleX(${trackScale})`,
          transition: 'all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      />

      {/* 位置和高度由 updateThumb 直接写到元素上，这里只给初始值 */}
      <div
        ref={thumbRef}
        className="absolute left-0 right-0 rounded-full cursor-grab active:cursor-grabbing pointer-events-auto"
        style={{
          top: '0px',
          height: `${MIN_THUMB_HEIGHT}px`,
          backgroundColor: 'color-mix(in srgb, var(--color-primary) 70%, transparent)',
          opacity: 0.95,
          boxShadow: `0 0 14px color-mix(in srgb, var(--color-primary) 65%, transparent),
                     0 3px 10px color-mix(in srgb, var(--color-primary) 45%, transparent)`,
          transform: 'scaleX(1) scaleY(1)',
          transition: 'none',
          backdropFilter: noBlur ? 'none' : 'blur(4px)',
          willChange: isDragging ? 'top' : 'auto',
        }}
        onMouseDown={startDrag}
      />

      {isDragging && thumbRef.current && (
        <div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            top: `calc(${thumbRef.current.style.top || '0px'} + ${Number.parseFloat(thumbRef.current.style.height || '0') / 2}px)`,
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            backgroundColor: 'color-mix(in srgb, var(--color-primary) 30%, transparent)',
            animation: 'scrollbar-pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          }}
        />
      )}
    </div>
  )
}
