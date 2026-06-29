<script setup lang="ts">
import { RadioGroupRoot } from 'reka-ui'

const props = withDefaults(defineProps<{
  modelValue?: string
    defaultValue?: string
    disabled?: boolean
    required?: boolean
    name?: string
    orientation?: 'horizontal' | 'vertical'
    class?: string
}>(), { disabled: false, orientation: 'vertical' })
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <RadioGroupRoot
    :class="['radio-group', props.class]"
    :model-value="modelValue"
    :default-value="defaultValue"
    :disabled="disabled"
    :required="required"
    :name="name"
    :orientation="orientation"
    data-slot="radio-group"
    v-bind="$attrs"
    @update:model-value="emit('update:modelValue', $event as string)"
  >
    <slot />
  </RadioGroupRoot>
</template>
