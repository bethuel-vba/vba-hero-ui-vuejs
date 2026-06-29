import { tv, type VariantProps } from '@heroui-vue/core'

export const colorAreaVariants = tv({
  slots: {
    base: 'color-area',
    thumb: 'color-area__thumb',
  },
  variants: {
    showDots: {
      true: { base: 'color-area--show-dots' },
    },
  },
})

export type ColorAreaVariants = VariantProps<typeof colorAreaVariants>
