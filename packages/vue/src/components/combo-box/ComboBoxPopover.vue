<script setup lang="ts">
import { ComboboxPortal, ComboboxContent, ComboboxViewport } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  position?: 'inline' | 'popper'
    align?: 'start' | 'center' | 'end'
    side?: 'top' | 'right' | 'bottom' | 'left'
    class?: string
}>(), { position: 'popper', side: 'bottom' })
</script>

<template>
  <ComboboxPortal>
    <ComboboxContent
      data-slot="combo-box-popover"
      :class="cn('combo-box__popover', props.class)"
      :position="position"
      :align="align"
      :side="side"
      v-bind="$attrs"
    >
      <ComboboxViewport data-slot="list-box" class="list-box">
        <slot />
      </ComboboxViewport>
    </ComboboxContent>
  </ComboboxPortal>
</template>
