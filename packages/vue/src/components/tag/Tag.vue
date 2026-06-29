<script setup lang="ts">
import { computed } from 'vue'
import { TagsInputItem, TagsInputItemText, TagsInputItemDelete } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  /** The tag value (required by the underlying TagsInput item) */
    value: string
    disabled?: boolean
    size?: 'sm' | 'md' | 'lg'
    variant?: 'default' | 'surface'
    class?: string
}>(), {
  size: 'md',
  variant: 'default',
})

const classes = computed(() =>
  cn('tag', `tag--${props.size}`, `tag--${props.variant}`, props.class),
)
</script>

<template>
  <TagsInputItem :value="value" :disabled="disabled" :class="classes" data-slot="tag">
    <slot>
      <TagsInputItemText />
    </slot>
    <TagsInputItemDelete
      class="tag__remove-button"
      data-slot="tag-remove-button"
      aria-label="Remove tag"
    >
      <slot name="remove">&times;</slot>
    </TagsInputItemDelete>
  </TagsInputItem>
</template>
