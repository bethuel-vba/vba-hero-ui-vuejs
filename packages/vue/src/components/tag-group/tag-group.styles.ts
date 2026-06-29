import { tv, type VariantProps } from '@heroui-vue/core'

export const tagGroupVariants = tv({
  slots: {
    base: 'tag-group',
    list: 'tag-group__list',
  },
})

export type TagGroupVariants = VariantProps<typeof tagGroupVariants>
