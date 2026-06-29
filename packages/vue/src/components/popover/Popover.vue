<script setup lang="ts">
import { PopoverRoot, PopoverTrigger, PopoverPortal, PopoverContent, PopoverArrow } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  side?: 'top' | 'right' | 'bottom' | 'left'
    align?: 'start' | 'center' | 'end'
    sideOffset?: number
    showArrow?: boolean
    triggerClass?: string
    class?: string
}>(), {
  side: 'bottom',
  align: 'center',
  sideOffset: 4,
  showArrow: false,
})
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const contentClass = computed(() => cn('popover', props.class))
</script>

<template>
  <PopoverRoot @update:open="emit('update:open', $event)">
    <PopoverTrigger :class="triggerClass" data-slot="popover-trigger">
      <slot name="trigger" />
    </PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        :class="contentClass"
        data-slot="popover-content"
        :side="props.side"
        :align="props.align"
        :side-offset="props.sideOffset"
      >
        <div class="popover__dialog" data-slot="popover-dialog">
          <slot />
        </div>
        <PopoverArrow v-if="showArrow" as-child>
          <svg
            data-slot="popover-overlay-arrow"
            fill="none"
            height="12"
            viewBox="0 0 12 12"
            width="12"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M0 0C5.48483 8 6.5 8 12 0Z" />
          </svg>
        </PopoverArrow>
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
