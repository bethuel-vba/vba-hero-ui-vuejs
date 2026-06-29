<script setup lang="ts">
import { PopoverTrigger } from 'reka-ui'
import { computed } from 'vue'
import { colorPickerVariants } from './color-picker.styles'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  class?: string
}>()

const slots = colorPickerVariants()
const triggerClass = computed(() => slots.trigger({ class: props.class }))
</script>

<template>
  <PopoverTrigger :class="triggerClass" data-slot="color-picker-trigger" v-bind="$attrs">
    <slot />
  </PopoverTrigger>
</template>
