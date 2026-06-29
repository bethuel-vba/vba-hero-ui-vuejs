<script setup lang="ts">
import { computed } from 'vue'
import Toast from './Toast.vue'
import { useToast, toast as toastApi } from './useToast'

type Placement = 'bottom' | 'bottom-start' | 'bottom-end' | 'top' | 'top-start' | 'top-end'

const props = withDefaults(defineProps<{
  placement?: Placement
}>(), { placement: 'bottom-end' })

const { toasts } = useToast()

// For top placements newest should appear at the top, for bottom at the bottom.
const ordered = computed(() =>
  props.placement.startsWith('top') ? [...toasts].slice().reverse() : [...toasts],
)
</script>

<template>
  <Teleport to="body">
    <div :class="`toast-region toast-region--${placement} hui-toaster`" data-slot="toast-region">
      <TransitionGroup name="hui-toast">
        <Toast
          v-for="t in ordered"
          :key="t.id"
          :title="t.title"
          :description="t.description"
          :status="t.status"
          @close="toastApi.close(t.id)"
        />
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style>
/* Lay toasts out as a clean stack (the upstream CSS positions them absolutely
   for react-aria's stacking model, which we replace with a simple flex column). */
.hui-toaster {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  --toast-width: 360px;
  max-width: calc(100vw - 2rem);
}
.hui-toaster.toast-region--top,
.hui-toaster.toast-region--top-start,
.hui-toaster.toast-region--top-end {
  flex-direction: column;
}

/* Enter / exit transitions */
.hui-toast-enter-active,
.hui-toast-leave-active {
  transition:
    opacity 0.25s var(--ease-out-quart),
    transform 0.25s var(--ease-out-quart);
}
.hui-toast-leave-active {
  position: absolute;
  width: 100%;
}
.hui-toast-enter-from,
.hui-toast-leave-to {
  opacity: 0;
  transform: translateY(0.75rem) scale(0.96);
}
.toast-region--top .hui-toast-enter-from,
.toast-region--top-start .hui-toast-enter-from,
.toast-region--top-end .hui-toast-enter-from,
.toast-region--top .hui-toast-leave-to,
.toast-region--top-start .hui-toast-leave-to,
.toast-region--top-end .hui-toast-leave-to {
  transform: translateY(-0.75rem) scale(0.96);
}
.hui-toast-move {
  transition: transform 0.25s var(--ease-out-quart);
}
</style>
