import { tv, type VariantProps } from '@heroui-vue/core'

export const avatarVariants = tv({
  base: 'avatar',
  variants: {
    size: { sm: 'avatar--sm', md: 'avatar--md', lg: 'avatar--lg' },
    variant: { default: '', soft: 'avatar--soft' },
    color: {
      default: 'avatar__fallback--default',
      accent: 'avatar__fallback--accent',
      success: 'avatar__fallback--success',
      warning: 'avatar__fallback--warning',
      danger: 'avatar__fallback--danger',
    },
  },
  defaultVariants: { size: 'md', variant: 'default', color: 'default' },
})

export type AvatarVariants = VariantProps<typeof avatarVariants>
