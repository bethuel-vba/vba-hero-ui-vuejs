<script setup lang="ts">
import { ColorSliderThumb as RekaColorSliderThumb } from 'reka-ui'
import { cn } from '@heroui-vue/core'
import { computed } from 'vue'
import { colorSliderVariants } from './color-slider.styles'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  class?: string
}>()

const slots = colorSliderVariants()
const thumbClass = computed(() => cn(slots.thumb(), props.class))
</script>

<template>
  <RekaColorSliderThumb :class="thumbClass" data-slot="color-slider-thumb" v-bind="$attrs">
    <template #default="slotProps">
      <slot v-bind="slotProps" />
    </template>
  </RekaColorSliderThumb>
</template>
