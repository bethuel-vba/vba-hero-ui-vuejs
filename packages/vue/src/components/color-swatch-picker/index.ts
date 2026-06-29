import ColorSwatchPickerRoot from './ColorSwatchPicker.vue'
import ColorSwatchPickerItem from './ColorSwatchPickerItem.vue'
import ColorSwatchPickerSwatch from './ColorSwatchPickerSwatch.vue'
import ColorSwatchPickerIndicator from './ColorSwatchPickerIndicator.vue'

const CompoundColorSwatchPicker = Object.assign(ColorSwatchPickerRoot, {
  Root: ColorSwatchPickerRoot,
  Item: ColorSwatchPickerItem,
  Swatch: ColorSwatchPickerSwatch,
  Indicator: ColorSwatchPickerIndicator,
})

export {
  CompoundColorSwatchPicker as ColorSwatchPicker,
  ColorSwatchPickerRoot,
  ColorSwatchPickerItem,
  ColorSwatchPickerSwatch,
  ColorSwatchPickerIndicator,
}
export { colorSwatchPickerVariants, type ColorSwatchPickerVariants } from './color-swatch-picker.styles'
