<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = defineProps<{
  class?: string
}>()

const classes = computed(() => cn('field-error', props.class))
</script>

<template>
  <div :class="classes" data-visible="true" data-slot="field-error">
    <slot />
  </div>
</template>
