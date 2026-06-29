<script setup lang="ts">
import { ColorFieldInput as RekaColorFieldInput } from 'reka-ui'
import { cn } from '@heroui-vue/core'
import { computed } from 'vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  class?: string
}>()

const inputClass = computed(() => cn('color-input-group__input', props.class))
</script>

<template>
  <RekaColorFieldInput :class="inputClass" data-slot="color-input-group-input" v-bind="$attrs" />
</template>
