<script setup lang="ts">
import { PopoverRoot } from 'reka-ui'
import { computed } from 'vue'
import { colorPickerVariants } from './color-picker.styles'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  open?: boolean
    defaultOpen?: boolean
    class?: string
}>()
const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const slots = colorPickerVariants()
const baseClass = computed(() => slots.base({ class: props.class }))

/**
 * Only forward props that are actually set. Binding reka PopoverRoot's
 * `open`/`defaultOpen` to `undefined` puts it into a broken half-controlled
 * state where the popover never opens. Omitting them keeps it uncontrolled.
 */
const rootProps = computed(() => {
  const p: Record<string, unknown> = {}
  if (props.open !== undefined) p.open = props.open
  if (props.defaultOpen !== undefined) p.defaultOpen = props.defaultOpen
  return p
})
</script>

<template>
  <PopoverRoot v-bind="rootProps" @update:open="emit('update:open', $event)">
    <div :class="baseClass" data-slot="color-picker" v-bind="$attrs">
      <slot />
    </div>
  </PopoverRoot>
</template>
