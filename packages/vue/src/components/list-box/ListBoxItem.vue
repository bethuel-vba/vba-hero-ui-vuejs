<script setup lang="ts">
import { ListboxItem, ListboxItemIndicator, type AcceptableValue } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  value: AcceptableValue
    disabled?: boolean
    variant?: 'default' | 'danger'
    class?: string
}>(), { variant: 'default' })
</script>

<template>
  <ListboxItem
    data-slot="list-box-item"
    :class="cn('list-box-item', `list-box-item--${variant}`, props.class)"
    :value="value"
    :disabled="disabled"
    :data-danger="variant === 'danger' || undefined"
    v-bind="$attrs"
  >
    <span data-slot="label">
      <slot />
    </span>
    <ListboxItemIndicator data-slot="list-box-item-indicator" class="list-box-item__indicator">
      <slot name="indicator">
        <svg
          data-slot="list-box-item-indicator--checkmark"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <polyline points="1 9 7 14 15 4" />
        </svg>
      </slot>
    </ListboxItemIndicator>
  </ListboxItem>
</template>
