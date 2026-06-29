import { tv, type VariantProps } from '@heroui-vue/core'

export const colorInputGroupVariants = tv({
  slots: {
    base: 'color-input-group',
    input: 'color-input-group__input',
    prefix: 'color-input-group__prefix',
    suffix: 'color-input-group__suffix',
  },
  variants: {
    variant: {
      primary: { base: 'color-input-group--primary' },
      secondary: { base: 'color-input-group--secondary' },
    },
    fullWidth: {
      true: { base: 'color-input-group--full-width' },
    },
  },
  defaultVariants: {
    variant: 'primary',
  },
})

export type ColorInputGroupVariants = VariantProps<typeof colorInputGroupVariants>
