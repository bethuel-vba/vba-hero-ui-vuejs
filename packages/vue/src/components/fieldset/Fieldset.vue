<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = defineProps<{
  disabled?: boolean
    class?: string
}>()

const classes = computed(() => cn('fieldset', props.class))
</script>

<template>
  <fieldset
    :class="classes"
    :disabled="disabled"
    :data-disabled="disabled || undefined"
    data-slot="fieldset"
  >
    <slot />
  </fieldset>
</template>
