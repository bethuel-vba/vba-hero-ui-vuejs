<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'
import { switchGroupVariants } from './switch-group.styles'

const props = withDefaults(defineProps<{
  orientation?: 'horizontal' | 'vertical'
    class?: string
}>(), { orientation: 'vertical' })

const rootClass = computed(() => cn(switchGroupVariants({ orientation: props.orientation }), props.class))
</script>

<template>
  <div :class="rootClass" data-slot="switch-group" v-bind="$attrs">
    <div class="switch-group__items">
      <slot />
    </div>
  </div>
</template>
