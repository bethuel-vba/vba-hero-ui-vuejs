<script setup lang="ts">
import { computed } from 'vue'
import { tv } from '@heroui-vue/core'

const textareaVariants = tv({
  base: 'textarea',
  variants: {
    variant: { primary: 'textarea--primary', secondary: 'textarea--secondary' },
    fullWidth: { true: 'textarea--full-width' },
  },
  defaultVariants: { variant: 'primary', fullWidth: false },
})

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary'
    modelValue?: string
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    invalid?: boolean
    rows?: number
    fullWidth?: boolean
    id?: string
    name?: string
    class?: string
}>(), { variant: 'primary', rows: 4, fullWidth: false, disabled: false, readonly: false, invalid: false })
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const classes = computed(() => textareaVariants({ variant: props.variant, fullWidth: props.fullWidth, class: props.class }))
</script>

<template>
  <textarea
    :class="classes"
    data-slot="textarea"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :readonly="readonly"
    :rows="rows"
    :id="id"
    :name="name"
    :data-invalid="invalid || undefined"
    v-bind="$attrs"
    @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
  />
</template>
