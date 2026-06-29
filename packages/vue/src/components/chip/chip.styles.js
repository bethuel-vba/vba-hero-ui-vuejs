import { tv } from '@heroui-vue/core';
export const chipVariants = tv({
    base: 'chip',
    variants: {
        variant: {
            primary: 'chip--primary',
            secondary: 'chip--secondary',
            tertiary: 'chip--tertiary',
            soft: 'chip--soft',
        },
        color: {
            default: 'chip--default',
            accent: 'chip--accent',
            success: 'chip--success',
            warning: 'chip--warning',
            danger: 'chip--danger',
        },
        size: { sm: 'chip--sm', md: 'chip--md', lg: 'chip--lg' },
    },
    defaultVariants: { variant: 'secondary', color: 'default', size: 'md' },
});
