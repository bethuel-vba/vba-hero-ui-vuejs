<script setup lang="ts">
import { AutocompleteItem, AutocompleteItemIndicator, type AcceptableValue } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  value: AcceptableValue
    disabled?: boolean
    class?: string
}>(), {})
</script>

<template>
  <AutocompleteItem
    data-slot="list-box-item"
    :class="cn('list-box-item', props.class)"
    :value="value"
    :disabled="disabled"
    v-bind="$attrs"
  >
    <span data-slot="label">
      <slot />
    </span>
    <AutocompleteItemIndicator data-slot="list-box-item-indicator" class="list-box-item__indicator">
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
    </AutocompleteItemIndicator>
  </AutocompleteItem>
</template>
