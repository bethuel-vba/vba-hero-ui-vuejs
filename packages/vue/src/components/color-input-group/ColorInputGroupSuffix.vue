<script setup lang="ts">
import { computed, inject } from 'vue'
import { cn } from '@heroui-vue/core'
import { COLOR_INPUT_GROUP_SLOTS } from './context'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  class?: string
}>()

const slots = inject(COLOR_INPUT_GROUP_SLOTS)
const suffixClass = computed(() => cn(slots?.value.suffix(), props.class))
</script>

<template>
  <div :class="suffixClass" data-slot="color-input-group-suffix" v-bind="$attrs">
    <slot />
  </div>
</template>
