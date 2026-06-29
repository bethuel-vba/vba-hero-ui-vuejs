<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = defineProps<{
  class?: string
}>()

const classes = computed(() => cn('empty-state', props.class))
</script>

<template>
  <div :class="classes" data-slot="empty-state">
    <slot>No results found</slot>
  </div>
</template>
