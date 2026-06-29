<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'
import { inputGroupVariants } from './input-group.styles'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary'
    fullWidth?: boolean
    invalid?: boolean
    disabled?: boolean
    class?: string
}>(), {
  variant: 'primary',
  fullWidth: false,
  invalid: false,
  disabled: false,
})

const rootClass = computed(() => cn(inputGroupVariants({ variant: props.variant, fullWidth: props.fullWidth }), props.class))

function onClick(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const target = e.target as HTMLElement
  const input = el.querySelector('input, textarea') as HTMLElement | null
  if (input && target !== input && !input.contains(target)) input.focus()
}
</script>

<template>
  <div
    :class="rootClass"
    data-slot="input-group"
    :data-invalid="invalid || undefined"
    :data-disabled="disabled || undefined"
    v-bind="$attrs"
    @click="onClick"
  >
    <slot />
  </div>
</template>
