import { tv, type VariantProps } from '@heroui-vue/core'

export const colorPickerVariants = tv({
  slots: {
    base: 'color-picker',
    trigger: 'color-picker__trigger',
    popover: 'color-picker__popover',
  },
})

export type ColorPickerVariants = VariantProps<typeof colorPickerVariants>
