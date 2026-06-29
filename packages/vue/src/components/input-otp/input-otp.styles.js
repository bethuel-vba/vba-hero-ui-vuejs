import { tv } from '@heroui-vue/core';
export const inputOtpVariants = tv({
    base: 'input-otp',
    variants: {
        variant: {
            primary: 'input-otp--primary',
            secondary: 'input-otp--secondary',
        },
    },
    defaultVariants: { variant: 'primary' },
});
