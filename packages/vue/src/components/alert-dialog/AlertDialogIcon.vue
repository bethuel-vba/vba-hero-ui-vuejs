<script setup lang="ts">
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  status?: 'default' | 'accent' | 'success' | 'warning' | 'danger'
    class?: string
}>(), { status: 'danger' })
</script>

<template>
  <div
    data-slot="alert-dialog-icon"
    :class="cn('alert-dialog__icon', `alert-dialog__icon--${status}`, props.class)"
  >
    <slot>
      <svg
        data-slot="alert-dialog-default-icon"
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    </slot>
  </div>
</template>
