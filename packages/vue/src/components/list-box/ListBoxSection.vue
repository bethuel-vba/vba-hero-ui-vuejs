<script setup lang="ts">
import { ListboxGroup, ListboxGroupLabel } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  label?: string
    class?: string
}>(), {})
</script>

<template>
  <ListboxGroup
    data-slot="list-box-section"
    :class="cn('list-box-section', props.class)"
    v-bind="$attrs"
  >
    <ListboxGroupLabel v-if="label || $slots.label" class="header" data-slot="header">
      <slot name="label">{{ label }}</slot>
    </ListboxGroupLabel>
    <slot />
  </ListboxGroup>
</template>
