<script setup lang="ts">
import { ColorSwatchPickerItem as RekaColorSwatchPickerItem } from 'reka-ui'
import { computed, inject } from 'vue'
import { cn } from '@heroui-vue/core'
import { COLOR_SWATCH_PICKER_SLOTS } from './context'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  value: string
    disabled?: boolean
    class?: string
}>()

const slots = inject(COLOR_SWATCH_PICKER_SLOTS)
const itemClass = computed(() => cn(slots?.value.item(), props.class))
</script>

<template>
  <RekaColorSwatchPickerItem
    :value="value"
    :disabled="disabled"
    :class="itemClass"
    data-slot="color-swatch-picker-item"
    :style="{ '--color-swatch-current': value }"
    v-bind="$attrs"
  >
    <slot />
  </RekaColorSwatchPickerItem>
</template>
