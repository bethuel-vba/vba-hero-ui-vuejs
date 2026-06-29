<script setup lang="ts">
defineProps<{
  modelValue?: string
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    name?: string
    id?: string
    rows?: number
}>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <textarea
    class="input-group__input"
    data-slot="input-group-textarea"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :readonly="readonly"
    :name="name"
    :id="id"
    :rows="rows"
    v-bind="$attrs"
    @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
  />
</template>
