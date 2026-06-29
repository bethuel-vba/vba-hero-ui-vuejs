<script setup lang="ts">
import { computed } from 'vue'
import { surfaceVariants } from './surface.styles'

const props = withDefaults(defineProps<{
  variant?: 'default' | 'secondary' | 'tertiary' | 'transparent'
    class?: string
}>(), {
  variant: 'default',
})

const classes = computed(() => surfaceVariants({ variant: props.variant, class: props.class }))
</script>

<template>
  <div :class="classes" data-slot="surface">
    <slot />
  </div>
</template>
