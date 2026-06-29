<script setup lang="ts">
import { computed } from 'vue'
import { ToolbarRoot } from 'reka-ui'
import { toolbarVariants } from './toolbar.styles'

const props = withDefaults(defineProps<{
  orientation?: 'horizontal' | 'vertical'
    isAttached?: boolean
    class?: string
}>(), { orientation: 'horizontal' })

const classes = computed(() =>
  toolbarVariants({
    orientation: props.orientation,
    isAttached: props.isAttached,
    class: props.class,
  }),
)
</script>

<template>
  <ToolbarRoot
    :class="classes"
    data-slot="toolbar"
    :orientation="orientation"
  >
    <slot />
  </ToolbarRoot>
</template>
