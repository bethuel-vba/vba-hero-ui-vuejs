<script setup lang="ts">
import { computed, inject } from 'vue'
import { cn } from '@heroui-vue/core'
import { COLOR_INPUT_GROUP_SLOTS } from './context'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  class?: string
}>()

const slots = inject(COLOR_INPUT_GROUP_SLOTS)
const inputClass = computed(() => cn(slots?.value.input(), props.class))
</script>

<template>
  <input :class="inputClass" data-slot="color-input-group-input" v-bind="$attrs" />
</template>
