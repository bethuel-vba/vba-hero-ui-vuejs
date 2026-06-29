<script setup lang="ts">
import { ColorSwatchPickerItemIndicator } from 'reka-ui'
import { computed, inject } from 'vue'
import { cn } from '@heroui-vue/core'
import { COLOR_SWATCH_PICKER_SLOTS } from './context'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  class?: string
}>()

const slots = inject(COLOR_SWATCH_PICKER_SLOTS)
const indicatorClass = computed(() => cn(slots?.value.indicator(), props.class))
</script>

<template>
  <ColorSwatchPickerItemIndicator
    as="span"
    :class="indicatorClass"
    data-slot="color-swatch-picker-indicator"
    aria-hidden="true"
    v-bind="$attrs"
  >
    <slot>
      <svg
        aria-hidden="true"
        data-slot="color-swatch-picker-checkmark"
        fill="none"
        role="presentation"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1.5"
        viewBox="0 0 12 12"
      >
        <polyline points="2.5 6 5 8.5 9.5 3" />
      </svg>
    </slot>
  </ColorSwatchPickerItemIndicator>
</template>
