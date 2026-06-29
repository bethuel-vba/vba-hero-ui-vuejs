<script setup lang="ts">
import { computed } from 'vue'
import { buttonVariants } from './button.styles'
import Spinner from '../spinner/Spinner.vue'

// inheritAttrs:false so fallthrough attrs (incl. handlers/ref injected by reka-ui
// `as-child` triggers) are applied exactly once via the explicit v-bind="$attrs".
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'outline' | 'danger' | 'danger-soft'
    size?: 'sm' | 'md' | 'lg'
    fullWidth?: boolean
    isIconOnly?: boolean
    as?: string
    disabled?: boolean
    loading?: boolean
    class?: string
}>(), {
  as: 'button',
  variant: 'primary',
  size: 'md',
  fullWidth: false,
  isIconOnly: false,
  disabled: false,
  loading: false,
})

const emit = defineEmits<{ click: [event: MouseEvent] }>()

const classes = computed(() =>
  buttonVariants({
    variant: props.variant,
    size: props.size,
    fullWidth: props.fullWidth,
    isIconOnly: props.isIconOnly,
    class: props.class,
  }),
)
</script>

<template>
  <component
    :is="as"
    :class="classes"
    :disabled="(disabled || loading) || undefined"
    :aria-disabled="(disabled || loading) || undefined"
    :data-pending="loading || undefined"
    v-bind="$attrs"
    @click="!disabled && !loading && emit('click', $event)"
  >
    <slot v-if="!loading" />
    <span v-if="loading" data-slot="spinner">
      <Spinner size="sm" color="current" />
    </span>
  </component>
</template>
