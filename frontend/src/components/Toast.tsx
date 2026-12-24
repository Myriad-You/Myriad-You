/** 出错提示：从顶部落下，3 秒后自动收起，鼠标停在上面时不收 */

import type { ToastMessage } from '../utils/toastManager'
import { useCallback, useEffect, useState } from 'react'
import { subscribeToast } from '../utils/toastManager'
import './Toast.css'

const DURATION_MS = 3000
/** 与 Toast.css 的退场动画一致 */
const EXIT_MS = 300
const MAX_VISIBLE = 5

interface ToastItem extends ToastMessage {
  id: number
}

function Toast({ title, message, onClose }: ToastMessage & { onClose: () => void }) {
  const [isHiding, setIsHiding] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setTimeout(() => {
      setIsHiding(true)
      setTimeout(onClose, EXIT_MS)
    }, DURATION_MS)
    return () => clearTimeout(timer)
  }, [isPaused, onClose])

  return (
    <div
      className={isHiding ? 'toast-container toast-hiding' : 'toast-container'}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="toast-message toast-error">
        <div className="toast-icon-wrapper">
          <img
            src="/icons/status/error.webp"
            alt=""
            aria-hidden="true"
            className="toast-icon toast-icon-asset"
            draggable={false}
            decoding="async"
          />
        </div>
        <div className="toast-content">
          {title && <div className="toast-title">{title}</div>}
          <div className="toast-text">{message}</div>
        </div>
      </div>
    </div>
  )
}

let nextId = 0

/** 放在应用根部；同时最多显示 5 条，多出来的排队 */
export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  useEffect(
    () => subscribeToast((toast) => setToasts((current) => [...current, { ...toast, id: nextId++ }])),
    [],
  )
  const remove = useCallback(
    (id: number) => setToasts((current) => current.filter((toast) => toast.id !== id)),
    [],
  )

  if (toasts.length === 0) return null

  return (
    <div className="toast-container-wrapper">
      {toasts.slice(0, MAX_VISIBLE).map((toast, index) => (
        <div
          key={toast.id}
          className="toast-container-item"
          style={{ transform: `translate(-50%, ${index * 72}px)`, zIndex: 9999 - index }}
        >
          <ToastEntry toast={toast} onRemove={remove} />
        </div>
      ))}
    </div>
  )
}

/** 固定 onClose 的引用：别的提示进出时，不会重置这一条的计时 */
function ToastEntry({ toast, onRemove }: { toast: ToastItem, onRemove: (id: number) => void }) {
  const close = useCallback(() => onRemove(toast.id), [onRemove, toast.id])
  return <Toast title={toast.title} message={toast.message} onClose={close} />
}
