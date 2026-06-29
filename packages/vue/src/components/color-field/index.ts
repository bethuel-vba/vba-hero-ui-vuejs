import ColorFieldRoot from './ColorField.vue'
import ColorFieldInput from './ColorFieldInput.vue'
import {
  ColorInputGroupRoot,
  ColorInputGroupPrefix,
  ColorInputGroupSuffix,
} from '../color-input-group'

const CompoundColorField = Object.assign(ColorFieldRoot, {
  Root: ColorFieldRoot,
  Group: ColorInputGroupRoot,
  Input: ColorFieldInput,
  Prefix: ColorInputGroupPrefix,
  Suffix: ColorInputGroupSuffix,
})

export {
  CompoundColorField as ColorField,
  ColorFieldRoot,
  ColorFieldInput,
}
export { colorFieldVariants, type ColorFieldVariants } from './color-field.styles'
