<script setup lang="ts">
import { AutocompleteAnchor, AutocompleteInput, AutocompleteTrigger } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  placeholder?: string
    fullWidth?: boolean
    class?: string
}>(), { fullWidth: false })
</script>

<template>
  <AutocompleteAnchor
    data-slot="autocomplete-trigger"
    :class="cn('autocomplete__trigger', fullWidth && 'autocomplete__trigger--full-width', props.class)"
  >
    <AutocompleteInput
      data-slot="autocomplete-value"
      class="autocomplete__value"
      :placeholder="placeholder"
      v-bind="$attrs"
    />
    <AutocompleteTrigger data-slot="autocomplete-indicator" class="autocomplete__indicator">
      <slot name="indicator">
        <svg
          data-slot="autocomplete-default-indicator"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </slot>
    </AutocompleteTrigger>
  </AutocompleteAnchor>
</template>
