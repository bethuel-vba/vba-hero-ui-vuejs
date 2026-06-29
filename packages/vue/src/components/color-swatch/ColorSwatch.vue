<script setup lang="ts">
import { ColorSwatch as RekaColorSwatch, colorToString, normalizeColor, type Color } from 'reka-ui'
import { computed } from 'vue'
import { colorSwatchVariants } from './color-swatch.styles'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{
  color?: string | Color
    label?: string
    shape?: 'circle' | 'square'
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
    class?: string
}>(), { shape: 'circle', size: 'md' })

const swatchClass = computed(() => colorSwatchVariants({ shape: props.shape, size: props.size, class: props.class }))

const colorCss = computed(() => {
  if (!props.color) return 'transparent'
  try {
    return colorToString(normalizeColor(props.color), 'rgb')
  } catch {
    return typeof props.color === 'string' ? props.color : 'transparent'
  }
})
</script>

<template>
  <RekaColorSwatch
    :color="color"
    :label="label"
    :class="swatchClass"
    data-slot="color-swatch"
    :style="{ '--color-swatch-current': colorCss }"
    v-bind="$attrs"
  >
    <slot />
  </RekaColorSwatch>
</template>
