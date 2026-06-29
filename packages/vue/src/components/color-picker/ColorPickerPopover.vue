<script setup lang="ts">
import { PopoverPortal, PopoverContent } from 'reka-ui'
import { computed } from 'vue'
import { colorPickerVariants } from './color-picker.styles'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{
  side?: 'top' | 'right' | 'bottom' | 'left'
    align?: 'start' | 'center' | 'end'
    sideOffset?: number
    class?: string
}>(), { side: 'bottom', align: 'start', sideOffset: 4 })

const slots = colorPickerVariants()
const popoverClass = computed(() => slots.popover({ class: props.class }))
</script>

<template>
  <PopoverPortal>
    <PopoverContent
      :class="popoverClass"
      data-slot="color-picker-popover"
      :side="side"
      :align="align"
      :side-offset="sideOffset"
      v-bind="$attrs"
    >
      <slot />
    </PopoverContent>
  </PopoverPortal>
</template>
