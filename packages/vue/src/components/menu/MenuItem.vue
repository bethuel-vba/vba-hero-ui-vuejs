<script setup lang="ts">
import { ListboxItem, ListboxItemIndicator, type AcceptableValue } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  value: AcceptableValue
    disabled?: boolean
    variant?: 'default' | 'danger'
    indicator?: 'checkmark' | 'dot'
    selectable?: boolean
    class?: string
}>(), {
  variant: 'default',
  indicator: 'checkmark',
  selectable: false,
})
</script>

<template>
  <ListboxItem
    data-slot="menu-item"
    :class="cn('menu-item', `menu-item--${variant}`, props.class)"
    :value="value"
    :disabled="disabled"
    :data-danger="variant === 'danger' || undefined"
    v-bind="$attrs"
  >
    <ListboxItemIndicator
      v-if="selectable"
      data-slot="menu-item-indicator"
      class="menu-item__indicator"
    >
      <slot name="indicator">
        <svg
          v-if="indicator === 'checkmark'"
          data-slot="menu-item-indicator--checkmark"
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
        <svg
          v-else
          data-slot="menu-item-indicator--dot"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14" />
        </svg>
      </slot>
    </ListboxItemIndicator>
    <span data-slot="label">
      <slot />
    </span>
  </ListboxItem>
</template>
