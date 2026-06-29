<script setup lang="ts">
import { DialogRoot, DialogPortal, DialogOverlay, DialogContent, DialogTitle, DialogClose } from 'reka-ui'
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  open?: boolean
    placement?: 'top' | 'bottom' | 'left' | 'right'
    backdrop?: 'opaque' | 'blur' | 'transparent'
    class?: string
}>(), { open: false, placement: 'right', backdrop: 'opaque' })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const backdropClass = computed(() => `drawer__backdrop drawer__backdrop--${props.backdrop}`)
const contentClass = computed(() => `drawer__content drawer__content--${props.placement}`)
const dialogClass = computed(() => ['drawer__dialog', props.class].filter(Boolean).join(' '))
</script>

<template>
  <DialogRoot :open="open" @update:open="emit('update:open', $event)">
    <slot name="trigger" />
    <DialogPortal>
      <DialogOverlay :class="backdropClass" data-slot="drawer-backdrop" @click="emit('update:open', false)" />
      <DialogContent :class="contentClass" data-slot="drawer-content" :data-placement="placement" @escape-key-down="emit('update:open', false)">
        <div :class="dialogClass" data-slot="drawer-dialog" :data-placement="placement" v-bind="$attrs">
          <slot />
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
