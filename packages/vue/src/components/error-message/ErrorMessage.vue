<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = defineProps<{
  class?: string
}>()

const classes = computed(() => cn('error-message', props.class))
</script>

<template>
  <span :class="classes" data-slot="error-message">
    <slot />
  </span>
</template>
