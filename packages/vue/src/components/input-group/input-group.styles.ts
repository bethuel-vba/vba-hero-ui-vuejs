import { tv, type VariantProps } from '@heroui-vue/core'

export const inputGroupVariants = tv({
  base: 'input-group',
  variants: {
    variant: {
      primary: 'input-group--primary',
      secondary: 'input-group--secondary',
    },
    fullWidth: { true: 'input-group--full-width' },
  },
  defaultVariants: { variant: 'primary', fullWidth: false },
})

export type InputGroupVariants = VariantProps<typeof inputGroupVariants>
