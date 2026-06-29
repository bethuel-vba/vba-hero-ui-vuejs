import ColorInputGroupRoot from './ColorInputGroup.vue'
import ColorInputGroupInput from './ColorInputGroupInput.vue'
import ColorInputGroupPrefix from './ColorInputGroupPrefix.vue'
import ColorInputGroupSuffix from './ColorInputGroupSuffix.vue'

const CompoundColorInputGroup = Object.assign(ColorInputGroupRoot, {
  Root: ColorInputGroupRoot,
  Input: ColorInputGroupInput,
  Prefix: ColorInputGroupPrefix,
  Suffix: ColorInputGroupSuffix,
})

export {
  CompoundColorInputGroup as ColorInputGroup,
  ColorInputGroupRoot,
  ColorInputGroupInput,
  ColorInputGroupPrefix,
  ColorInputGroupSuffix,
}
export { colorInputGroupVariants, type ColorInputGroupVariants } from './color-input-group.styles'
