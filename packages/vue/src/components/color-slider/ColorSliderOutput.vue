<script setup lang="ts">
import { cn } from '@heroui-vue/core'
import { computed } from 'vue'
import { colorSliderVariants } from './color-slider.styles'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  class?: string
}>()

const slots = colorSliderVariants()
const outputClass = computed(() => cn(slots.output(), props.class))
</script>

<template>
  <output :class="outputClass" data-slot="color-slider-output" v-bind="$attrs">
    <slot />
  </output>
</template>
