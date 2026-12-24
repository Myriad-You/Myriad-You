/** 在任意位置弹出出错提示，由 components/Toast.tsx 显示 */

export interface ToastMessage {
  message: string
  title?: string
}

type Listener = (toast: ToastMessage) => void

const listeners = new Set<Listener>()

export function subscribeToast(listener: Listener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function showError(message: string, title?: string): void {
  listeners.forEach((listener) => listener({ message, title }))
}
