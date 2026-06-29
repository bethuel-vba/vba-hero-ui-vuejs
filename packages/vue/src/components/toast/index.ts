import Toast from './Toast.vue'
import Toaster from './Toaster.vue'
import { defineComponent, h } from 'vue'
import { ToastProvider, ToastViewport, ToastTitle, ToastDescription, ToastAction, ToastClose } from 'reka-ui'

const ToastIcon = defineComponent({ name: 'ToastIcon', setup(_, { slots, attrs }) { return () => h('span', { 'data-slot': 'toast-icon', class: 'toast__icon', ...attrs }, slots.default?.()) } })
const ToastContent = defineComponent({ name: 'ToastContent', setup(_, { slots, attrs }) { return () => h('div', { 'data-slot': 'toast-content', class: 'toast__content', ...attrs }, slots.default?.()) } })

const CompoundToast = Object.assign(Toast, {
  Provider: ToastProvider,
  Viewport: ToastViewport,
  Icon: ToastIcon,
  Content: ToastContent,
  Title: ToastTitle,
  Description: ToastDescription,
  Action: ToastAction,
  Close: ToastClose,
})

export {
  CompoundToast as Toast,
  Toaster,
  ToastProvider,
  ToastViewport,
  ToastIcon,
  ToastContent,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastClose,
}
export { useToast, toast } from './useToast'
export type { ToastItem, ToastOptions, ToastStatus } from './useToast'
