import ColorSwatchRoot from './ColorSwatch.vue'

const CompoundColorSwatch = Object.assign(ColorSwatchRoot, {
  Root: ColorSwatchRoot,
})

export { CompoundColorSwatch as ColorSwatch, ColorSwatchRoot }
export { colorSwatchVariants, type ColorSwatchVariants } from './color-swatch.styles'
