<script setup lang="ts">
import { ColorFieldRoot, type Color, type ColorChannel, type ColorSpace } from 'reka-ui'
import { computed } from 'vue'
import { colorFieldVariants } from './color-field.styles'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  modelValue?: string | Color
    defaultValue?: string | Color
    colorSpace?: ColorSpace
    channel?: ColorChannel
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    disableWheelChange?: boolean
    locale?: string
    step?: number
    required?: boolean
    fullWidth?: boolean
    class?: string
}>()
const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:color': [value: Color]
}>()

const baseClass = computed(() => colorFieldVariants({ fullWidth: props.fullWidth, class: props.class }))

/**
 * Only forward props that are actually set. Binding reka's `modelValue`/etc. to
 * `undefined` puts the root into a broken half-controlled state. Omitting them
 * keeps it cleanly uncontrolled.
 */
const rootProps = computed(() => {
  const p: Record<string, unknown> = {}
  const keys = ['modelValue', 'defaultValue', 'colorSpace', 'channel', 'placeholder', 'disabled', 'readonly', 'disableWheelChange', 'locale', 'step', 'required'] as const
  for (const k of keys) {
    const v = (props as Record<string, unknown>)[k]
    if (v !== undefined && v !== null) p[k] = v
  }
  return p
})
</script>

<template>
  <ColorFieldRoot
    :class="baseClass"
    data-slot="color-field"
    :data-required="required ? 'true' : undefined"
    v-bind="{ ...rootProps, ...$attrs }"
    @update:model-value="emit('update:modelValue', $event)"
    @update:color="emit('update:color', $event)"
  >
    <slot />
  </ColorFieldRoot>
</template>
