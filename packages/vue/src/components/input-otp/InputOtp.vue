<script setup lang="ts">
import { PinInputRoot, PinInputInput } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'
import { inputOtpVariants } from './input-otp.styles'

const props = withDefaults(defineProps<{
  modelValue?: string[]
    defaultValue?: string[]
    /** Number of slots to render. */
    length?: number
    variant?: 'primary' | 'secondary'
    type?: 'text' | 'number'
    mask?: boolean
    otp?: boolean
    placeholder?: string
    disabled?: boolean
    invalid?: boolean
    id?: string
    name?: string
    class?: string
}>(), {
  length: 4,
  variant: 'primary',
  type: 'text',
  disabled: false,
  invalid: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string[]]
  complete: [value: string[]]
}>()

const rootClass = computed(() => cn(inputOtpVariants({ variant: props.variant }), props.class))
</script>

<template>
  <PinInputRoot
    :class="rootClass"
    :model-value="modelValue"
    :default-value="defaultValue"
    :type="type"
    :mask="mask"
    :otp="otp"
    :placeholder="placeholder"
    :disabled="disabled"
    :id="id"
    :name="name"
    :data-disabled="disabled || undefined"
    :data-invalid="invalid || undefined"
    data-slot="input-otp"
    v-bind="$attrs"
    @update:model-value="emit('update:modelValue', $event)"
    @complete="emit('complete', $event)"
  >
    <div class="input-otp__group" data-slot="input-otp-group">
      <PinInputInput
        v-for="i in length"
        :key="i - 1"
        :index="i - 1"
        class="input-otp__slot"
        :data-disabled="disabled || undefined"
        :data-invalid="invalid || undefined"
        data-slot="input-otp-slot"
      />
    </div>
    <slot />
  </PinInputRoot>
</template>
