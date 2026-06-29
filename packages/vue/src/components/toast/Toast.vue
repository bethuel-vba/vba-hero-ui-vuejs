<script setup lang="ts">
import { cn } from '@heroui-vue/core'
import type { ToastStatus } from './useToast'

const props = withDefaults(defineProps<{
  title?: string
    description?: string
    status?: ToastStatus
    class?: string
}>(), { status: 'default' })
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <div
    :class="cn('toast', status !== 'default' && `toast--${status}`, props.class)"
    data-slot="toast"
    data-frontmost="true"
    style="position: relative; left: auto; right: auto;"
    role="status"
    aria-live="polite"
  >
    <span class="toast__indicator" data-slot="toast-indicator">
      <slot name="icon">
        <svg v-if="status === 'success'" data-slot="toast-default-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M8 15A7 7 0 108 1a7 7 0 000 14zm3.36-8.86a.75.75 0 10-1.22-.88L7.3 9.23 5.84 7.77a.75.75 0 10-1.06 1.06l2.06 2.06a.75.75 0 001.15-.1l3.37-4.65z" clip-rule="evenodd" />
        </svg>
        <svg v-else-if="status === 'warning'" data-slot="toast-default-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M7.13 2.3a1 1 0 011.74 0l5.6 9.7a1 1 0 01-.87 1.5H2.4a1 1 0 01-.87-1.5l5.6-9.7zM8 5.5a.75.75 0 01.75.75v3a.75.75 0 01-1.5 0v-3A.75.75 0 018 5.5zm0 6.5a.9.9 0 100-1.8.9.9 0 000 1.8z" clip-rule="evenodd" />
        </svg>
        <svg v-else-if="status === 'danger'" data-slot="toast-default-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M8 15A7 7 0 108 1a7 7 0 000 14zM8 4.25a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0V5A.75.75 0 018 4.25zM8 12a.9.9 0 100-1.8.9.9 0 000 1.8z" clip-rule="evenodd" />
        </svg>
        <svg v-else data-slot="toast-default-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M8 15A7 7 0 108 1a7 7 0 000 14zM8 4a.9.9 0 100 1.8A.9.9 0 008 4zm.75 3.5a.75.75 0 00-1.5 0v3.5a.75.75 0 001.5 0v-3.5z" clip-rule="evenodd" />
        </svg>
      </slot>
    </span>

    <div class="toast__content" data-slot="toast-content">
      <p v-if="title || $slots.default" class="toast__title" data-slot="toast-title">
        <slot>{{ title }}</slot>
      </p>
      <p v-if="description || $slots.description" class="toast__description" data-slot="toast-description">
        <slot name="description">{{ description }}</slot>
      </p>
    </div>

    <slot name="action" />

    <button
      type="button"
      class="toast__close-button close-button"
      data-slot="toast-close-button"
      aria-label="Close"
      @click="emit('close')"
    >
      <svg data-slot="close-button-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <path d="M4 4l8 8M12 4l-8 8" stroke-linecap="round" />
      </svg>
    </button>
  </div>
</template>
