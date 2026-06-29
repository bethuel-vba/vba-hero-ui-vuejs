<script setup lang="ts">
import { AutocompletePortal, AutocompleteContent, AutocompleteViewport } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  position?: 'inline' | 'popper'
    align?: 'start' | 'center' | 'end'
    side?: 'top' | 'right' | 'bottom' | 'left'
    class?: string
}>(), { position: 'popper', side: 'bottom' })
</script>

<template>
  <AutocompletePortal>
    <AutocompleteContent
      data-slot="autocomplete-popover"
      :class="cn('autocomplete__popover', props.class)"
      :position="position"
      :align="align"
      :side="side"
      v-bind="$attrs"
    >
      <AutocompleteViewport data-slot="list-box" class="list-box">
        <slot />
      </AutocompleteViewport>
    </AutocompleteContent>
  </AutocompletePortal>
</template>
