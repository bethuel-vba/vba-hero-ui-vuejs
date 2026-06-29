<script setup lang="ts">
import { ColorSliderTrack as RekaColorSliderTrack } from 'reka-ui'
import { cn } from '@heroui-vue/core'
import { computed } from 'vue'
import { colorSliderVariants } from './color-slider.styles'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  class?: string
}>()

const slots = colorSliderVariants()
const trackClass = computed(() => cn(slots.track(), props.class))
</script>

<template>
  <RekaColorSliderTrack :class="trackClass" data-slot="color-slider-track" v-bind="$attrs">
    <slot />
  </RekaColorSliderTrack>
</template>
