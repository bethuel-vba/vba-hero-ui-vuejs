import { tv, type VariantProps } from '@heroui-vue/core'

export const textfieldVariants = tv({
  base: 'textfield',
  variants: {
    fullWidth: { true: 'textfield--full-width' },
  },
  defaultVariants: { fullWidth: false },
})

export type TextfieldVariants = VariantProps<typeof textfieldVariants>
