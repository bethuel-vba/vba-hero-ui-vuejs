<script setup lang="ts">
import { computed } from 'vue'
import { badgeVariants } from './badge.styles'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'soft'
    color?: 'default' | 'accent' | 'success' | 'warning' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    placement?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
    class?: string
}>(), {
  variant: 'primary',
  color: 'default',
  size: 'md',
})

const classes = computed(() =>
  badgeVariants({ variant: props.variant, color: props.color, size: props.size, placement: props.placement, class: props.class }),
)
</script>

<template>
  <span :class="classes" data-slot="badge">
    <span class="badge__label" data-slot="badge-label"><slot /></span>
  </span>
</template>
