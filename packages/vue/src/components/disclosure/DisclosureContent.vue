<script setup lang="ts">
import { CollapsibleContent } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  class?: string
}>(), {})
</script>

<template>
  <CollapsibleContent
    data-slot="disclosure-content"
    :class="cn('disclosure__content', props.class)"
    v-bind="$attrs"
  >
    <div class="disclosure__body">
      <slot />
    </div>
  </CollapsibleContent>
</template>
