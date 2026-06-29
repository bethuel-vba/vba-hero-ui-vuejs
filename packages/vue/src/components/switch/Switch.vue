<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from 'reka-ui'
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  modelValue?: boolean
    defaultChecked?: boolean
    disabled?: boolean
    required?: boolean
    id?: string
    name?: string
    size?: 'sm' | 'md' | 'lg'
    color?: 'accent' | 'success' | 'warning' | 'danger'
    class?: string
}>(), { size: 'md', color: 'accent', disabled: false })
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
const rootClass = computed(() => ['switch', props.size !== 'md' ? `switch--${props.size}` : '', props.color !== 'accent' ? `switch--${props.color}` : '', props.class].filter(Boolean).join(' '))
</script>

<template>
  <SwitchRoot
    :class="rootClass"
    data-slot="switch"
    :checked="modelValue"
    :default-checked="defaultChecked"
    :disabled="disabled"
    :required="required"
    :id="id"
    :name="name"
    v-bind="$attrs"
    @update:checked="emit('update:modelValue', $event)"
  >
    <span class="switch__control" data-slot="switch-control">
      <SwitchThumb class="switch__thumb" data-slot="switch-thumb" />
    </span>
    <span v-if="$slots.default" class="switch__label" data-slot="switch-label">
      <slot />
    </span>
  </SwitchRoot>
</template>
