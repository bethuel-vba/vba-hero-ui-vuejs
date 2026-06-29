import { reactive, readonly } from 'vue'

export type ToastStatus = 'default' | 'success' | 'warning' | 'danger' | 'accent'

export interface ToastOptions {
  title?: string
  description?: string
  status?: ToastStatus
  timeout?: number
}

export interface ToastItem extends ToastOptions {
  id: string
  open: boolean
}

const state = reactive<{ toasts: ToastItem[] }>({ toasts: [] })

let counter = 0
const timers = new Map<string, ReturnType<typeof setTimeout>>()

function close(id: string) {
  const t = state.toasts.find((x) => x.id === id)
  if (t) t.open = false
  const timer = timers.get(id)
  if (timer) {
    clearTimeout(timer)
    timers.delete(id)
  }
  // Remove after exit transition
  setTimeout(() => {
    const idx = state.toasts.findIndex((x) => x.id === id)
    if (idx !== -1) state.toasts.splice(idx, 1)
  }, 200)
}

function add(options: ToastOptions): string {
  const id = `toast-${++counter}`
  const timeout = options.timeout ?? 4000
  state.toasts.push({ id, open: true, status: 'default', ...options })
  if (timeout > 0) {
    timers.set(
      id,
      setTimeout(() => close(id), timeout),
    )
  }
  return id
}

function clear() {
  state.toasts.forEach((t) => close(t.id))
}

function withStatus(status: ToastStatus) {
  return (message: string, options: Omit<ToastOptions, 'status' | 'title'> = {}) =>
    add({ title: message, status, ...options })
}

export const toast = Object.assign(
  (message: string, options: Omit<ToastOptions, 'title'> = {}) => add({ title: message, ...options }),
  {
    success: withStatus('success'),
    warning: withStatus('warning'),
    danger: withStatus('danger'),
    info: withStatus('accent'),
    close,
    clear,
  },
)

export function useToast() {
  return {
    toasts: readonly(state.toasts),
    toast,
    close,
    clear,
  }
}
