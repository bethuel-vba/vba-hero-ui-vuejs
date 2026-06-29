<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = defineProps<{
  class?: string
}>()

const classes = computed(() => cn('description', props.class))
</script>

<template>
  <span :class="classes" data-slot="description">
    <slot />
  </span>
</template>
