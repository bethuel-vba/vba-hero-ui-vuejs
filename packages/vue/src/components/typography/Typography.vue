<script setup lang="ts">
import { computed } from 'vue'

type TypographyType = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'body-sm' | 'body-xs' | 'code'
type TypographyAlign = 'start' | 'center' | 'end' | 'justify'
type TypographyColor = 'default' | 'muted'
type TypographyWeight = 'normal' | 'medium' | 'semibold' | 'bold'

const defaultElementByType: Record<TypographyType, string> = {
  body: 'p',
  'body-sm': 'p',
  'body-xs': 'p',
  code: 'code',
  h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h5', h6: 'h6',
}

const typeClass: Record<TypographyType, string> = {
  body: 'typography--body',
  'body-sm': 'typography--body-sm',
  'body-xs': 'typography--body-xs',
  code: 'typography--code',
  h1: 'typography--h1', h2: 'typography--h2', h3: 'typography--h3',
  h4: 'typography--h4', h5: 'typography--h5', h6: 'typography--h6',
}

const alignClass: Record<TypographyAlign, string> = {
  start: 'typography--align-start',
  center: 'typography--align-center',
  end: 'typography--align-end',
  justify: 'typography--align-justify',
}

const colorClass: Record<TypographyColor, string> = {
  default: 'typography--color-default',
  muted: 'typography--color-muted',
}

const weightClass: Record<TypographyWeight, string> = {
  normal: 'typography--weight-normal',
  medium: 'typography--weight-medium',
  semibold: 'typography--weight-semibold',
  bold: 'typography--weight-bold',
}

const props = withDefaults(defineProps<{
  as?: string
    type?: TypographyType
    align?: TypographyAlign
    color?: TypographyColor
    weight?: TypographyWeight
    truncate?: boolean
    /** Render as a prose container (styles raw HTML children). */
    prose?: boolean
    class?: string
}>(), {
  type: 'body',
  align: 'start',
  color: 'default',
})

const tag = computed(() => (props.prose ? (props.as ?? 'div') : (props.as ?? defaultElementByType[props.type!])))

const classes = computed(() => {
  if (props.prose) {
    return ['typography-prose', props.class].filter(Boolean).join(' ')
  }

  return [
    'typography',
    typeClass[props.type!],
    alignClass[props.align!],
    colorClass[props.color!],
    props.weight ? weightClass[props.weight] : '',
    props.truncate ? 'typography--truncate' : '',
    props.class,
  ]
    .filter(Boolean)
    .join(' ')
})
</script>

<template>
  <component
    :is="tag"
    :class="classes"
    :data-slot="prose ? 'prose' : 'typography'"
    :data-type="prose ? undefined : type"
    v-bind="$attrs"
  ><slot /></component>
</template>
