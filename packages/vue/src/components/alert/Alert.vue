<script setup lang="ts">
import { computed } from 'vue'
import { tv } from '@heroui-vue/core'

const alertVariants = tv({
  base: 'alert',
  variants: {
    color: {
      default: 'alert--default',
      accent: 'alert--accent',
      success: 'alert--success',
      warning: 'alert--warning',
      danger: 'alert--danger',
    },
  },
  defaultVariants: { color: 'default' },
})

const props = withDefaults(defineProps<{
  color?: 'default' | 'accent' | 'success' | 'warning' | 'danger'
    class?: string
}>(), { color: 'default' })
const classes = computed(() => alertVariants({ color: props.color, class: props.class }))
</script>

<template>
  <div :class="classes" data-slot="alert-root" role="alert" v-bind="$attrs">
    <div v-if="$slots.icon" class="alert__indicator" data-slot="alert-indicator">
      <slot name="icon" />
    </div>
    <div class="alert__content" data-slot="alert-content">
      <slot />
    </div>
    <div v-if="$slots.action" class="alert__action">
      <slot name="action" />
    </div>
  </div>
</template>
