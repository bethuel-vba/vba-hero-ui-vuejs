<script setup lang="ts">
import { ColorSliderRoot, type Color, type ColorChannel, type ColorSpace } from 'reka-ui'
import { computed } from 'vue'
import { colorSliderVariants } from './color-slider.styles'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{
  modelValue?: string | Color
    defaultValue?: string | Color
    colorSpace?: ColorSpace
    channel: ColorChannel
    orientation?: 'horizontal' | 'vertical'
    dir?: 'ltr' | 'rtl'
    inverted?: boolean
    disabled?: boolean
    step?: number
    class?: string
}>(), { orientation: 'horizontal' })
const emit = defineEmits<{
  'update:modelValue': [value: string | Color]
  'update:color': [value: Color]
  change: [value: string]
  changeEnd: [value: string]
}>()

const slots = colorSliderVariants()
const baseClass = computed(() => slots.base({ class: props.class }))

/**
 * Only forward props that are actually set. Binding reka's `modelValue`/etc. to
 * `undefined` puts the root into a broken half-controlled state. Omitting them
 * keeps it cleanly uncontrolled. `channel`/`orientation` are always defined.
 */
const rootProps = computed(() => {
  const p: Record<string, unknown> = {}
  const keys = ['modelValue', 'defaultValue', 'colorSpace', 'dir', 'inverted', 'disabled', 'step'] as const
  for (const k of keys) {
    const v = (props as Record<string, unknown>)[k]
    if (v !== undefined && v !== null) p[k] = v
  }
  return p
})
</script>

<template>
  <ColorSliderRoot
    :class="baseClass"
    data-slot="color-slider"
    :channel="channel"
    :orientation="orientation"
    v-bind="{ ...rootProps, ...$attrs }"
    @update:model-value="emit('update:modelValue', $event)"
    @update:color="emit('update:color', $event)"
    @change="emit('change', $event)"
    @change-end="emit('changeEnd', $event)"
  >
    <slot />
  </ColorSliderRoot>
</template>
