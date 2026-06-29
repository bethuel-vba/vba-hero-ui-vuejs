<script setup lang="ts">
import { ComboboxAnchor, ComboboxInput, ComboboxTrigger } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  placeholder?: string
    fullWidth?: boolean
    class?: string
}>(), { fullWidth: false })
</script>

<template>
  <ComboboxAnchor
    :class="cn('combo-box__input-group', fullWidth && 'combo-box__input-group--full-width', props.class)"
  >
    <ComboboxInput data-slot="input" class="input" :placeholder="placeholder" v-bind="$attrs">
      <slot name="input" />
    </ComboboxInput>
    <ComboboxTrigger data-slot="combo-box-trigger" class="combo-box__trigger">
      <slot name="trigger">
        <svg
          data-slot="combo-box-trigger-default-icon"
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
    </ComboboxTrigger>
  </ComboboxAnchor>
</template>
