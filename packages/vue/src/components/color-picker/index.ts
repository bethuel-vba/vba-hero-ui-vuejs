import ColorPickerRoot from './ColorPicker.vue'
import ColorPickerTrigger from './ColorPickerTrigger.vue'
import ColorPickerPopover from './ColorPickerPopover.vue'

const CompoundColorPicker = Object.assign(ColorPickerRoot, {
  Root: ColorPickerRoot,
  Trigger: ColorPickerTrigger,
  Popover: ColorPickerPopover,
})

export {
  CompoundColorPicker as ColorPicker,
  ColorPickerRoot,
  ColorPickerTrigger,
  ColorPickerPopover,
}
export { colorPickerVariants, type ColorPickerVariants } from './color-picker.styles'
