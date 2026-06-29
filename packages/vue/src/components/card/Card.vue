<script setup lang="ts">
import { computed } from 'vue'
import { tv } from '@heroui-vue/core'

const cardVariants = tv({
  base: 'card',
  variants: {
    variant: {
      default: 'card--default',
      secondary: 'card--secondary',
      tertiary: 'card--tertiary',
      transparent: 'card--transparent',
    },
  },
  defaultVariants: { variant: 'default' },
})

const props = withDefaults(
  defineProps<{
    variant?: 'default' | 'secondary' | 'tertiary' | 'transparent'
    as?: string
    class?: string
  }>(),
  { as: 'div', variant: 'default' },
)
const classes = computed(() => cardVariants({ variant: props.variant, class: props.class }))
</script>

<template>
  <component :is="as" :class="classes" data-slot="card" v-bind="$attrs">
    <slot />
  </component>
</template>
