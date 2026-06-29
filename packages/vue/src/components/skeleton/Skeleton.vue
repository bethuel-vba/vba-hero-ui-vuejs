<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  class?: string
    width?: string
    height?: string
    animation?: 'shimmer' | 'pulse' | 'none'
}>(), {
  animation: 'shimmer',
})

const classes = computed(() =>
  ['skeleton', `skeleton--${props.animation}`, props.class].filter(Boolean).join(' '),
)
</script>

<template>
  <span
    :class="classes"
    :style="{ width: width, height: height }"
    aria-hidden="true"
    v-bind="$attrs"
  >
    <slot />
  </span>
</template>
