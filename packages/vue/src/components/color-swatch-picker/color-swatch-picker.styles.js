import { tv } from '@heroui-vue/core';
export const colorSwatchPickerVariants = tv({
    slots: {
        base: 'color-swatch-picker',
        item: 'color-swatch-picker__item',
        swatch: 'color-swatch-picker__swatch',
        indicator: 'color-swatch-picker__indicator',
    },
    variants: {
        layout: {
            grid: { base: 'color-swatch-picker--grid' },
            stack: { base: 'color-swatch-picker--stack' },
        },
        size: {
            xs: { base: 'color-swatch-picker--xs' },
            sm: { base: 'color-swatch-picker--sm' },
            md: { base: 'color-swatch-picker--md' },
            lg: { base: 'color-swatch-picker--lg' },
            xl: { base: 'color-swatch-picker--xl' },
        },
        variant: {
            circle: { base: 'color-swatch-picker--circle' },
            square: { base: 'color-swatch-picker--square' },
        },
    },
    defaultVariants: {
        layout: 'grid',
        size: 'md',
        variant: 'circle',
    },
});
