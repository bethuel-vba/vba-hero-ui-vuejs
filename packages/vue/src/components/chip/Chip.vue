<script setup lang="ts">
import { computed } from 'vue'
import { chipVariants } from './chip.styles'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'tertiary' | 'soft'
    color?: 'default' | 'accent' | 'success' | 'warning' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    class?: string
}>(), {
  variant: 'secondary',
  color: 'default',
  size: 'md',
})

const classes = computed(() =>
  chipVariants({ variant: props.variant, color: props.color, size: props.size, class: props.class }),
)
</script>

<template>
  <span :class="classes" data-slot="chip">
    <slot name="start" />
    <span class="chip__label" data-slot="chip-label"><slot /></span>
    <slot name="end" />
  </span>
</template>
