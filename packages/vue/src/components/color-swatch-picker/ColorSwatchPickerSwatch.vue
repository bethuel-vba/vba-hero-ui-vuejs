<script setup lang="ts">
import { ColorSwatchPickerItemSwatch } from 'reka-ui'
import { computed, inject } from 'vue'
import { cn } from '@heroui-vue/core'
import { COLOR_SWATCH_PICKER_SLOTS } from './context'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  class?: string
}>()

const slots = inject(COLOR_SWATCH_PICKER_SLOTS)
const swatchClass = computed(() => cn(slots?.value.swatch(), props.class))
</script>

<template>
  <ColorSwatchPickerItemSwatch :class="swatchClass" data-slot="color-swatch-picker-swatch" v-bind="$attrs" />
</template>
