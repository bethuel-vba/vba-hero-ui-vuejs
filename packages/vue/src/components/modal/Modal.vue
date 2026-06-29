<script setup lang="ts">
import { DialogRoot, DialogPortal, DialogOverlay, DialogContent, DialogTitle, DialogDescription, DialogClose } from 'reka-ui'
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  open?: boolean
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'full'
    placement?: 'auto' | 'top' | 'center' | 'bottom'
    backdrop?: 'opaque' | 'blur' | 'transparent'
    scrollBehavior?: 'inside' | 'outside'
}>(), {
  open: false,
  size: 'md',
  placement: 'auto',
  backdrop: 'opaque',
  scrollBehavior: 'inside',
})

const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const backdropClass = computed(() => `modal__backdrop modal__backdrop--${props.backdrop}`)
const containerClass = computed(() => ['modal__container', props.scrollBehavior === 'outside' ? 'modal__container--scroll-outside' : ''].filter(Boolean).join(' '))
const dialogClass = computed(() => `modal__dialog modal__dialog--${props.size} modal__dialog--scroll-${props.scrollBehavior}`)
</script>

<template>
  <DialogRoot :open="open" @update:open="emit('update:open', $event)">
    <slot name="trigger" />
    <DialogPortal>
      <DialogOverlay :class="backdropClass" data-slot="modal-backdrop" @click="emit('update:open', false)">
        <div :class="containerClass" data-slot="modal-container" :data-placement="placement">
          <DialogContent :class="dialogClass" data-slot="modal-dialog" :data-placement="placement" @escape-key-down="emit('update:open', false)">
            <slot />
          </DialogContent>
        </div>
      </DialogOverlay>
    </DialogPortal>
  </DialogRoot>
</template>
