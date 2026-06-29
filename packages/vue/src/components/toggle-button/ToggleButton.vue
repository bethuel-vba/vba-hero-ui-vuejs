<script setup lang="ts">
import { computed } from 'vue'
import { Toggle } from 'reka-ui'
import { tv } from '@heroui-vue/core'

const toggleButtonVariants = tv({
  base: 'toggle-button',
  variants: {
    variant: {
      default: 'toggle-button--default',
      ghost: 'toggle-button--ghost',
    },
    size: {
      sm: 'toggle-button--sm',
      md: 'toggle-button--md',
      lg: 'toggle-button--lg',
    },
    isIconOnly: {
      true: 'toggle-button--icon-only',
    },
  },
  defaultVariants: { variant: 'default', size: 'md', isIconOnly: false },
})

const props = withDefaults(defineProps<{
  variant?: 'default' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    isIconOnly?: boolean
    /** Controlled pressed state */
    pressed?: boolean
    /** Uncontrolled default pressed state */
    defaultValue?: boolean
    disabled?: boolean
    class?: string
}>(), {
  variant: 'default',
  size: 'md',
  isIconOnly: false,
})
const emit = defineEmits<{ 'update:pressed': [value: boolean] }>()

const classes = computed(() =>
  toggleButtonVariants({
    variant: props.variant,
    size: props.size,
    isIconOnly: props.isIconOnly,
    class: props.class,
  }),
)
</script>

<template>
  <Toggle
    :class="classes"
    data-slot="toggle-button"
    :pressed="pressed"
    :default-value="defaultValue"
    :disabled="disabled"
    @update:pressed="emit('update:pressed', $event)"
  >
    <slot />
  </Toggle>
</template>
