<script setup lang="ts">
import { cn } from '@heroui-vue/core'
import { dateInputGroupVariants } from './date-input-group.styles'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary'
    fullWidth?: boolean
    invalid?: boolean
    disabled?: boolean
    class?: string
}>(), {
  variant: 'primary',
  fullWidth: false,
})
</script>

<template>
  <div
    :class="cn(dateInputGroupVariants({ variant: props.variant, fullWidth: props.fullWidth }), props.class)"
    role="group"
    data-slot="date-input-group"
    :data-invalid="props.invalid ? 'true' : undefined"
    :data-disabled="props.disabled ? 'true' : undefined"
    v-bind="$attrs"
  >
    <slot />
  </div>
</template>
