import { tv } from '@heroui-vue/core';
export const badgeVariants = tv({
    base: 'badge',
    variants: {
        variant: {
            primary: 'badge--primary',
            secondary: 'badge--secondary',
            soft: 'badge--soft',
        },
        color: {
            default: 'badge--default',
            accent: 'badge--accent',
            success: 'badge--success',
            warning: 'badge--warning',
            danger: 'badge--danger',
        },
        size: {
            sm: 'badge--sm',
            md: 'badge--md',
            lg: 'badge--lg',
        },
        placement: {
            'top-right': 'badge--top-right',
            'top-left': 'badge--top-left',
            'bottom-right': 'badge--bottom-right',
            'bottom-left': 'badge--bottom-left',
        },
    },
    defaultVariants: { variant: 'primary', color: 'default', size: 'md' },
});
export const badgeAnchorVariants = tv({ base: 'badge-anchor' });
