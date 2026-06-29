<script setup lang="ts">
import { AlertDialogRoot, AlertDialogPortal, AlertDialogOverlay, AlertDialogContent } from 'reka-ui'
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  open?: boolean
    defaultOpen?: boolean
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'cover'
    placement?: 'auto' | 'top' | 'center' | 'bottom'
    backdrop?: 'opaque' | 'blur' | 'transparent'
}>(), {
  size: 'md',
  placement: 'auto',
  backdrop: 'opaque',
})

const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const backdropClass = computed(() => `alert-dialog__backdrop alert-dialog__backdrop--${props.backdrop}`)
const dialogClass = computed(() => `alert-dialog__dialog alert-dialog__dialog--${props.size}`)

// Omit undefined open/defaultOpen so reka's AlertDialogRoot never receives `open: undefined`
// (binding undefined silently prevents the overlay from ever opening).
const rootProps = computed(() => {
  const p: Record<string, unknown> = {}
  if (props.open !== undefined) p.open = props.open
  if (props.defaultOpen !== undefined) p.defaultOpen = props.defaultOpen
  return p
})
</script>

<template>
  <AlertDialogRoot v-bind="rootProps" @update:open="emit('update:open', $event)">
    <slot name="trigger" />
    <AlertDialogPortal>
      <AlertDialogOverlay data-slot="alert-dialog-backdrop" :class="backdropClass">
        <div class="alert-dialog__container" :data-placement="placement">
          <AlertDialogContent
            data-slot="alert-dialog-dialog"
            :class="dialogClass"
            :data-placement="placement"
          >
            <slot />
          </AlertDialogContent>
        </div>
      </AlertDialogOverlay>
    </AlertDialogPortal>
  </AlertDialogRoot>
</template>
