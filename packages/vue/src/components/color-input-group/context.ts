import type { ComputedRef, InjectionKey } from 'vue'
import type { colorInputGroupVariants } from './color-input-group.styles'

export type ColorInputGroupSlots = ReturnType<typeof colorInputGroupVariants>

export const COLOR_INPUT_GROUP_SLOTS: InjectionKey<ComputedRef<ColorInputGroupSlots>> =
  Symbol('ColorInputGroupSlots')
