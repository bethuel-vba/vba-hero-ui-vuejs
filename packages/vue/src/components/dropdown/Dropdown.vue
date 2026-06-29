<script setup lang="ts">
import { DropdownMenuRoot, DropdownMenuTrigger, DropdownMenuPortal, DropdownMenuContent } from 'reka-ui'

const props = withDefaults(defineProps<{
  side?: 'top' | 'right' | 'bottom' | 'left'
    align?: 'start' | 'center' | 'end'
    triggerClass?: string
}>(), { side: 'bottom', align: 'start' })
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
</script>

<template>
  <DropdownMenuRoot @update:open="emit('update:open', $event)">
    <DropdownMenuTrigger :class="triggerClass" data-slot="dropdown-trigger">
      <slot name="trigger" />
    </DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent
        class="dropdown__popover"
        data-slot="dropdown-popover"
        :side="props.side"
        :align="props.align"
        :side-offset="4"
      >
        <div class="dropdown__menu" data-slot="dropdown-menu">
          <slot />
        </div>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>
