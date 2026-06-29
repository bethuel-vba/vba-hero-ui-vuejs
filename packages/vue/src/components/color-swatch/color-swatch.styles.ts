import { tv, type VariantProps } from '@heroui-vue/core'

export const colorSwatchVariants = tv({
  base: 'color-swatch',
  variants: {
    shape: {
      circle: 'color-swatch--circle',
      square: 'color-swatch--square',
    },
    size: {
      xs: 'color-swatch--xs',
      sm: 'color-swatch--sm',
      md: 'color-swatch--md',
      lg: 'color-swatch--lg',
      xl: 'color-swatch--xl',
    },
  },
  defaultVariants: {
    shape: 'circle',
    size: 'md',
  },
})

export type ColorSwatchVariants = VariantProps<typeof colorSwatchVariants>
