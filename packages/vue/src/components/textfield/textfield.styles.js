import { tv } from '@heroui-vue/core';
export const textfieldVariants = tv({
    base: 'textfield',
    variants: {
        fullWidth: { true: 'textfield--full-width' },
    },
    defaultVariants: { fullWidth: false },
});
