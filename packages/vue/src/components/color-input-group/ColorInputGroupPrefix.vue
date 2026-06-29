<script setup lang="ts">
import { computed, inject } from 'vue'
import { cn } from '@heroui-vue/core'
import { COLOR_INPUT_GROUP_SLOTS } from './context'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  class?: string
}>()

const slots = inject(COLOR_INPUT_GROUP_SLOTS)
const prefixClass = computed(() => cn(slots?.value.prefix(), props.class))
</script>

<template>
  <div :class="prefixClass" data-slot="color-input-group-prefix" v-bind="$attrs">
    <slot />
  </div>
</template>
