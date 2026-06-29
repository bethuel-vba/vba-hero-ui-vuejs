import { tv } from '@heroui-vue/core';
export const labelVariants = tv({
    base: 'label',
    variants: {
        isRequired: { true: 'label--required' },
        isDisabled: { true: 'label--disabled' },
        isInvalid: { true: 'label--invalid' },
    },
});
