<script setup lang="ts">
import { computed } from 'vue'
import { tv } from '@heroui-vue/core'

const closeButtonVariants = tv({
  base: 'close-button',
  variants: {
    variant: {
      default: 'close-button--default',
    },
  },
  defaultVariants: { variant: 'default' },
})

const props = withDefaults(defineProps<{
  variant?: 'default'
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    class?: string
}>(), {
  type: 'button',
  variant: 'default',
})

const classes = computed(() => closeButtonVariants({ variant: props.variant, class: props.class }))
</script>

<template>
  <button
    :type="type"
    :class="classes"
    :disabled="disabled"
    aria-label="Close"
    data-slot="close-button"
  >
    <slot>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class="size-4"
        data-slot="close-button-icon"
      >
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </slot>
  </button>
</template>
