import type { StorePreview } from '../../../services/tappStore'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { loadPreview } from '../../../services/tappStore'

interface StorePreviewFrameProps {
  preview: StorePreview
  title: string
  onError?: () => void
}

/** 按作者声明的尺寸渲染预览页，再整体缩放去填满外层容器；读不到就什么也不显示 */
export function StorePreviewFrame({ preview, title, onError }: StorePreviewFrameProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [transform, setTransform] = useState('scale(0)')
  const [page, setPage] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const { width, height, fit, focus, theme } = preview

  useEffect(() => {
    const controller = new AbortController()
    loadPreview(preview, controller.signal).then(setPage, () => {
      if (!controller.signal.aborted) onError?.()
    })
    return () => controller.abort()
  }, [preview, onError])

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new ResizeObserver(() => {
      const ratios = [element.clientWidth / width, element.clientHeight / height]
      const scale = fit === 'contain' ? Math.min(...ratios) : Math.max(...ratios)
      const x = (element.clientWidth - width * scale) * focus.x
      const y = (element.clientHeight - height * scale) * focus.y
      setTransform(`translate(${x}px, ${y}px) scale(${scale})`)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [width, height, fit, focus])

  return (
    <span ref={ref} className="lp-store-frame">
      {page && (
        <iframe
          srcDoc={page}
          title={title}
          sandbox=""
          tabIndex={-1}
          data-ready={ready}
          onLoad={() => setReady(true)}
          style={{ width, height, transform, colorScheme: theme }}
        />
      )}
    </span>
  )
}
