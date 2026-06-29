import { tv, type VariantProps } from '@heroui-vue/core'

export const buttonGroupVariants = tv({
  base: 'button-group',
  variants: {
    orientation: {
      horizontal: 'button-group--horizontal',
      vertical: 'button-group--vertical',
    },
    fullWidth: {
      true: 'button-group--full-width',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
})

export type ButtonGroupVariants = VariantProps<typeof buttonGroupVariants>
