<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{
  variant?: 'default' | 'light'; class?: string
}>(), { variant: 'default' })
const classes = computed(() =>
  ['kbd', props.variant === 'light' ? 'kbd--light' : '', props.class].filter(Boolean).join(' '),
)
</script>
<template>
  <kbd :class="classes" v-bind="$attrs"><slot /></kbd>
</template>
