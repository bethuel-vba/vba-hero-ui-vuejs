<script setup lang="ts">
import { CollapsibleTrigger } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  class?: string
}>(), {})
</script>

<template>
  <CollapsibleTrigger
    data-slot="disclosure-trigger"
    :class="cn('disclosure__trigger', props.class)"
    v-bind="$attrs"
  >
    <slot />
    <slot name="indicator">
      <svg
        data-slot="disclosure-indicator"
        class="disclosure__indicator"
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
  </CollapsibleTrigger>
</template>
