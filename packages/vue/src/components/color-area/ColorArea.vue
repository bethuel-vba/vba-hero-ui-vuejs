<script setup lang="ts">
import { ColorAreaRoot, ColorAreaArea, colorToString, type Color, type ColorChannel, type ColorSpace } from 'reka-ui'
import { computed, provide, ref } from 'vue'
import { colorAreaVariants } from './color-area.styles'
import { COLOR_AREA_THUMB_COLOR } from './context'

defineOptions({ inheritAttrs: false })

const props = defineProps<{
  modelValue?: string | Color
    defaultValue?: string | Color
    colorSpace?: ColorSpace
    xChannel?: ColorChannel
    yChannel?: ColorChannel
    disabled?: boolean
    xName?: string
    yName?: string
    showDots?: boolean
    class?: string
}>()
const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:color': [value: Color]
  change: [value: string]
  changeEnd: [value: string]
}>()

const currentColor = ref<string | undefined>()
provide(COLOR_AREA_THUMB_COLOR, currentColor)

function onUpdateColor(value: Color) {
  currentColor.value = colorToString(value, 'rgb')
  emit('update:color', value)
}

const slots = computed(() => colorAreaVariants({ showDots: props.showDots }))
const baseClass = computed(() => slots.value.base({ class: props.class }))

/**
 * Only forward props that are actually set. Binding reka's `modelValue`/etc. to
 * `undefined` puts the root into a broken half-controlled state. Omitting them
 * keeps it cleanly uncontrolled.
 */
const rootProps = computed(() => {
  const p: Record<string, unknown> = {}
  const keys = ['modelValue', 'defaultValue', 'colorSpace', 'xChannel', 'yChannel', 'disabled', 'xName', 'yName'] as const
  for (const k of keys) {
    const v = (props as Record<string, unknown>)[k]
    if (v !== undefined && v !== null) p[k] = v
  }
  return p
})
</script>

<template>
  <ColorAreaRoot
    v-bind="rootProps"
    @update:model-value="emit('update:modelValue', $event)"
    @update:color="onUpdateColor"
    @change="emit('change', $event)"
    @change-end="emit('changeEnd', $event)"
  >
    <template #default="{ style }">
      <ColorAreaArea
        :class="baseClass"
        data-slot="color-area"
        :style="{ '--color-area-background': (style as Record<string, string>)?.background, background: 'var(--color-area-background)' }"
        v-bind="$attrs"
      >
        <slot />
      </ColorAreaArea>
    </template>
  </ColorAreaRoot>
</template>
