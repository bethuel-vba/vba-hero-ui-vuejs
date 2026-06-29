<script setup lang="ts">
import { ColorAreaThumb as RekaColorAreaThumb } from 'reka-ui'
import { computed, inject } from 'vue'
import { cn } from '@heroui-vue/core'
import { COLOR_AREA_THUMB_COLOR } from './context'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  class?: string
}>()

const thumbColor = inject(COLOR_AREA_THUMB_COLOR)
const thumbStyle = computed(() => ({ '--color-area-thumb-color': thumbColor?.value }))
</script>

<template>
  <RekaColorAreaThumb
    :class="cn('color-area__thumb', props.class)"
    data-slot="color-area-thumb"
    :style="thumbStyle"
    v-bind="$attrs"
  >
    <slot />
  </RekaColorAreaThumb>
</template>
