import { tv, type VariantProps } from '@heroui-vue/core'

export const colorSliderVariants = tv({
  slots: {
    base: 'color-slider',
    output: 'color-slider__output',
    track: 'color-slider__track',
    thumb: 'color-slider__thumb',
  },
})

export type ColorSliderVariants = VariantProps<typeof colorSliderVariants>
