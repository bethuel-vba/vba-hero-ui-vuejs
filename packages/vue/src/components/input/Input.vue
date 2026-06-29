<script setup lang="ts">
import { computed } from 'vue'
import { tv } from '@heroui-vue/core'

const inputVariants = tv({
  base: 'input',
  variants: {
    variant: { primary: 'input--primary', secondary: 'input--secondary' },
    fullWidth: { true: 'input--full-width' },
  },
  defaultVariants: { variant: 'primary', fullWidth: false },
})

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary'
    fullWidth?: boolean
    modelValue?: string | number
    type?: string
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    invalid?: boolean
    id?: string
    name?: string
    autocomplete?: string
    class?: string
}>(), {
  type: 'text',
  variant: 'primary',
  fullWidth: false,
  disabled: false,
  readonly: false,
  invalid: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [event: Event]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
}>()

const classes = computed(() => inputVariants({ variant: props.variant, fullWidth: props.fullWidth, class: props.class }))
</script>

<template>
  <input
    :class="classes"
    data-slot="input"
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :readonly="readonly"
    :id="id"
    :name="name"
    :autocomplete="autocomplete"
    :data-invalid="invalid || undefined"
    v-bind="$attrs"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    @change="emit('change', $event)"
    @blur="emit('blur', $event)"
    @focus="emit('focus', $event)"
  />
</template>
