<script setup lang="ts">
import { CheckboxGroupRoot } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  modelValue?: string[]
    defaultValue?: string[]
    disabled?: boolean
    required?: boolean
    name?: string
    orientation?: 'horizontal' | 'vertical'
    class?: string
}>(), { disabled: false })
const emit = defineEmits<{ 'update:modelValue': [value: string[]] }>()

const rootClass = computed(() => cn('checkbox-group', props.class))
</script>

<template>
  <CheckboxGroupRoot
    :class="rootClass"
    :model-value="modelValue"
    :default-value="defaultValue"
    :disabled="disabled"
    :required="required"
    :name="name"
    :orientation="orientation"
    data-slot="checkbox-group"
    v-bind="$attrs"
    @update:model-value="emit('update:modelValue', $event as string[])"
  >
    <slot />
  </CheckboxGroupRoot>
</template>
