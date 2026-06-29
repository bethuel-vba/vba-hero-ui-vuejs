import { tv, type VariantProps } from '@heroui-vue/core'

export const spinnerVariants = tv({
  base: 'spinner',
  variants: {
    size: {
      sm: 'spinner--sm',
      md: 'spinner--md',
      lg: 'spinner--lg',
      xl: 'spinner--xl',
    },
    color: {
      current: 'spinner--current',
      accent: 'spinner--accent',
      danger: 'spinner--danger',
      success: 'spinner--success',
      warning: 'spinner--warning',
    },
  },
  defaultVariants: { size: 'md', color: 'accent' },
})

export type SpinnerVariants = VariantProps<typeof spinnerVariants>
