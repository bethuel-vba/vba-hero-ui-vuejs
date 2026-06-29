<script setup lang="ts">
import { computed } from 'vue'
import { TagsInputRoot } from 'reka-ui'
import { tagGroupVariants } from './tag-group.styles'

const props = defineProps<{
  modelValue?: string[]
    defaultValue?: string[]
    disabled?: boolean
    /** Allow duplicate tag values */
    duplicate?: boolean
    /** Add tag value on paste */
    addOnPaste?: boolean
    class?: string
}>()
const emit = defineEmits<{ 'update:modelValue': [value: string[]] }>()

const slots = tagGroupVariants()
const baseClass = computed(() => slots.base({ class: props.class }))
</script>

<template>
  <TagsInputRoot
    :class="baseClass"
    data-slot="tag-group"
    :model-value="modelValue"
    :default-value="defaultValue"
    :disabled="disabled"
    :duplicate="duplicate"
    :add-on-paste="addOnPaste"
    @update:model-value="emit('update:modelValue', $event as string[])"
  >
    <slot />
  </TagsInputRoot>
</template>
