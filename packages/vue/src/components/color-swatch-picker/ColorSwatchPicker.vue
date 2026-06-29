<script setup lang="ts">
import { ColorSwatchPickerRoot } from 'reka-ui'
import { computed, provide } from 'vue'
import { colorSwatchPickerVariants } from './color-swatch-picker.styles'
import { COLOR_SWATCH_PICKER_SLOTS } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{
  modelValue?: string | string[]
    defaultValue?: string | string[]
    multiple?: boolean
    orientation?: 'horizontal' | 'vertical'
    dir?: 'ltr' | 'rtl'
    disabled?: boolean
    layout?: 'grid' | 'stack'
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
    variant?: 'circle' | 'square'
    class?: string
}>(), { layout: 'grid', size: 'md', variant: 'circle' })
const emit = defineEmits<{ 'update:modelValue': [value: string | string[]] }>()

const slots = computed(() => colorSwatchPickerVariants({ layout: props.layout, size: props.size, variant: props.variant }))
provide(COLOR_SWATCH_PICKER_SLOTS, slots)

const baseClass = computed(() => slots.value.base({ class: props.class }))

/**
 * Only forward props that are actually set. Binding reka's `modelValue`/etc. to
 * `undefined` puts the root into a broken half-controlled state. Omitting them
 * keeps it cleanly uncontrolled.
 */
const rootProps = computed(() => {
  const p: Record<string, unknown> = {}
  const keys = ['modelValue', 'defaultValue', 'multiple', 'orientation', 'dir', 'disabled'] as const
  for (const k of keys) {
    const v = (props as Record<string, unknown>)[k]
    if (v !== undefined && v !== null) p[k] = v
  }
  return p
})
</script>

<template>
  <ColorSwatchPickerRoot
    :class="baseClass"
    data-slot="color-swatch-picker"
    v-bind="{ ...rootProps, ...$attrs }"
    @update:model-value="emit('update:modelValue', $event as string | string[])"
  >
    <slot />
  </ColorSwatchPickerRoot>
</template>
