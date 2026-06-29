import ColorSliderRoot from './ColorSlider.vue'
import ColorSliderOutput from './ColorSliderOutput.vue'
import ColorSliderTrack from './ColorSliderTrack.vue'
import ColorSliderThumb from './ColorSliderThumb.vue'

const CompoundColorSlider = Object.assign(ColorSliderRoot, {
  Root: ColorSliderRoot,
  Output: ColorSliderOutput,
  Track: ColorSliderTrack,
  Thumb: ColorSliderThumb,
})

export {
  CompoundColorSlider as ColorSlider,
  ColorSliderRoot,
  ColorSliderOutput,
  ColorSliderTrack,
  ColorSliderThumb,
}
export { colorSliderVariants, type ColorSliderVariants } from './color-slider.styles'
