import { tv, type VariantProps } from '@heroui-vue/core'

export const toolbarVariants = tv({
  base: 'toolbar',
  variants: {
    orientation: {
      horizontal: 'toolbar--horizontal',
      vertical: 'toolbar--vertical',
    },
    isAttached: {
      true: 'toolbar--attached',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
})

export type ToolbarVariants = VariantProps<typeof toolbarVariants>
