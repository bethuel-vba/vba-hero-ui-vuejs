import { computed } from 'vue';
import { TagsInputItem, TagsInputItemText, TagsInputItemDelete } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {
    size: 'md',
    variant: 'default',
});
const classes = computed(() => cn('tag', `tag--${props.size}`, `tag--${props.variant}`, props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    size: 'md',
    variant: 'default',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.TagsInputItem;
/** @type {[typeof __VLS_components.TagsInputItem, typeof __VLS_components.TagsInputItem, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    value: (__VLS_ctx.value),
    disabled: (__VLS_ctx.disabled),
    ...{ class: (__VLS_ctx.classes) },
    dataSlot: "tag",
}));
const __VLS_2 = __VLS_1({
    value: (__VLS_ctx.value),
    disabled: (__VLS_ctx.disabled),
    ...{ class: (__VLS_ctx.classes) },
    dataSlot: "tag",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
var __VLS_5 = {};
const __VLS_7 = {}.TagsInputItemText;
/** @type {[typeof __VLS_components.TagsInputItemText, ]} */ ;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({}));
const __VLS_9 = __VLS_8({}, ...__VLS_functionalComponentArgsRest(__VLS_8));
const __VLS_11 = {}.TagsInputItemDelete;
/** @type {[typeof __VLS_components.TagsInputItemDelete, typeof __VLS_components.TagsInputItemDelete, ]} */ ;
// @ts-ignore
const __VLS_12 = __VLS_asFunctionalComponent(__VLS_11, new __VLS_11({
    ...{ class: "tag__remove-button" },
    dataSlot: "tag-remove-button",
    'aria-label': "Remove tag",
}));
const __VLS_13 = __VLS_12({
    ...{ class: "tag__remove-button" },
    dataSlot: "tag-remove-button",
    'aria-label': "Remove tag",
}, ...__VLS_functionalComponentArgsRest(__VLS_12));
__VLS_14.slots.default;
var __VLS_15 = {};
var __VLS_14;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['tag__remove-button']} */ ;
// @ts-ignore
var __VLS_6 = __VLS_5, __VLS_16 = __VLS_15;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            TagsInputItem: TagsInputItem,
            TagsInputItemText: TagsInputItemText,
            TagsInputItemDelete: TagsInputItemDelete,
            classes: classes,
        };
    },
    __typeProps: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
