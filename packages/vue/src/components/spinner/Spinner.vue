<script setup lang="ts">
import { computed } from 'vue'
import { spinnerVariants } from './spinner.styles'

const props = withDefaults(defineProps<{
  size?: 'sm' | 'md' | 'lg' | 'xl'
    color?: 'current' | 'accent' | 'danger' | 'success' | 'warning'
    label?: string
    class?: string
}>(), {
  size: 'md',
  color: 'accent',
})

const classes = computed(() => spinnerVariants({ size: props.size, color: props.color, class: props.class }))
</script>

<template>
  <span :class="classes" :aria-label="label ?? 'Loading'" role="status">
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" class="size-full">
      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="40 60" />
    </svg>
  </span>
</template>
