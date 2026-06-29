<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = defineProps<{
  class?: string
}>()

const classes = computed(() => cn('header', props.class))
</script>

<template>
  <header :class="classes" data-slot="header">
    <slot />
  </header>
</template>
