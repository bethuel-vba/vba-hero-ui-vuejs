import { tv } from '@heroui-vue/core';
export const dateInputGroupVariants = tv({
    base: 'date-input-group',
    variants: {
        variant: {
            primary: 'date-input-group--primary',
            secondary: 'date-input-group--secondary',
        },
        fullWidth: { true: 'date-input-group--full-width' },
    },
    defaultVariants: { variant: 'primary', fullWidth: false },
});
