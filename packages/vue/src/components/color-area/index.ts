import ColorAreaRoot from './ColorArea.vue'
import ColorAreaThumb from './ColorAreaThumb.vue'

const CompoundColorArea = Object.assign(ColorAreaRoot, {
  Root: ColorAreaRoot,
  Thumb: ColorAreaThumb,
})

export { CompoundColorArea as ColorArea, ColorAreaRoot, ColorAreaThumb }
export { colorAreaVariants, type ColorAreaVariants } from './color-area.styles'
