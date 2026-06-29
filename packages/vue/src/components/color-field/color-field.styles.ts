import { tv, type VariantProps } from '@heroui-vue/core'

export const colorFieldVariants = tv({
  base: 'color-field',
  variants: {
    fullWidth: {
      true: 'color-field--full-width',
    },
  },
})

export type ColorFieldVariants = VariantProps<typeof colorFieldVariants>
