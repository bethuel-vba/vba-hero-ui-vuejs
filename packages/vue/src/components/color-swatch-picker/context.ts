import type { ComputedRef, InjectionKey } from 'vue'
import type { colorSwatchPickerVariants } from './color-swatch-picker.styles'

export type ColorSwatchPickerSlots = ReturnType<typeof colorSwatchPickerVariants>

export const COLOR_SWATCH_PICKER_SLOTS: InjectionKey<ComputedRef<ColorSwatchPickerSlots>> =
  Symbol('ColorSwatchPickerSlots')
