<script setup lang="ts">
const props = defineProps<{
  class?: string
}>()

const emit = defineEmits<{
  submit: [event: Event]
  reset: [event: Event]
}>()
</script>

<template>
  <form :class="props.class" data-slot="form" @submit="emit('submit', $event)" @reset="emit('reset', $event)">
    <slot />
  </form>
</template>
