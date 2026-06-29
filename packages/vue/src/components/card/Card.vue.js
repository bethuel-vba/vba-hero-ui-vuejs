import { computed } from 'vue';
import { tv } from '@heroui-vue/core';
const cardVariants = tv({
    base: 'card',
    variants: {
        variant: {
            default: 'card--default',
            secondary: 'card--secondary',
            tertiary: 'card--tertiary',
            transparent: 'card--transparent',
        },
    },
    defaultVariants: { variant: 'default' },
});
const props = withDefaults(defineProps(), { as: 'div', variant: 'default' });
const classes = computed(() => cardVariants({ variant: props.variant, class: props.class }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ as: 'div', variant: 'default' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = ((__VLS_ctx.as));
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: (__VLS_ctx.classes) },
    dataSlot: "card",
}));
const __VLS_2 = __VLS_1({
    ...{ class: (__VLS_ctx.classes) },
    dataSlot: "card",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
var __VLS_5 = {};
var __VLS_3;
// @ts-ignore
var __VLS_6 = __VLS_5;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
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
