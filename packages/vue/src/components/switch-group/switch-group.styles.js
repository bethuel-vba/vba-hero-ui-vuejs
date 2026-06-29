import { tv } from '@heroui-vue/core';
export const switchGroupVariants = tv({
    base: 'switch-group',
    variants: {
        orientation: {
            horizontal: 'switch-group--horizontal',
            vertical: 'switch-group--vertical',
        },
    },
    defaultVariants: { orientation: 'vertical' },
});
