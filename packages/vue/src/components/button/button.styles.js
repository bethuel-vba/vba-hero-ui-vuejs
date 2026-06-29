import { tv } from '@heroui-vue/core';
export const buttonVariants = tv({
    base: 'button',
    variants: {
        variant: {
            primary: 'button--primary',
            secondary: 'button--secondary',
            tertiary: 'button--tertiary',
            ghost: 'button--ghost',
            outline: 'button--outline',
            danger: 'button--danger',
            'danger-soft': 'button--danger-soft',
        },
        size: {
            sm: 'button--sm',
            md: 'button--md',
            lg: 'button--lg',
        },
        fullWidth: { true: 'button--full-width' },
        isIconOnly: { true: 'button--icon-only' },
    },
    defaultVariants: {
        variant: 'primary',
        size: 'md',
        fullWidth: false,
        isIconOnly: false,
    },
});
