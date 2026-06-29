import { tv } from '@heroui-vue/core';
export const meterVariants = tv({
    slots: {
        base: 'meter',
        output: 'meter__output',
        track: 'meter__track',
        fill: 'meter__fill',
    },
    variants: {
        color: {
            accent: 'meter--accent',
            success: 'meter--success',
            warning: 'meter--warning',
            danger: 'meter--danger',
        },
        size: {
            sm: 'meter--sm',
            md: 'meter--md',
            lg: 'meter--lg',
        },
    },
    defaultVariants: { color: 'accent', size: 'md' },
});
