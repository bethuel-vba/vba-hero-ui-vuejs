import { tv, type VariantProps } from '@heroui-vue/core'

export const toggleButtonGroupVariants = tv({
  base: 'toggle-button-group',
  variants: {
    orientation: {
      horizontal: 'toggle-button-group--horizontal',
      vertical: 'toggle-button-group--vertical',
    },
    fullWidth: {
      true: 'toggle-button-group--full-width',
    },
    isDetached: {
      true: 'toggle-button-group--detached',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
})

export type ToggleButtonGroupVariants = VariantProps<typeof toggleButtonGroupVariants>
