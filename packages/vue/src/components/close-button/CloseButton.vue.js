import { computed } from 'vue';
import { tv } from '@heroui-vue/core';
const closeButtonVariants = tv({
    base: 'close-button',
    variants: {
        variant: {
            default: 'close-button--default',
        },
    },
    defaultVariants: { variant: 'default' },
});
const props = withDefaults(defineProps(), {
    type: 'button',
    variant: 'default',
});
const classes = computed(() => closeButtonVariants({ variant: props.variant, class: props.class }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    type: 'button',
    variant: 'default',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    type: (__VLS_ctx.type),
    ...{ class: (__VLS_ctx.classes) },
    disabled: (__VLS_ctx.disabled),
    'aria-label': "Close",
    'data-slot': "close-button",
});
var __VLS_0 = {};
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    'stroke-width': "2",
    'stroke-linecap': "round",
    'stroke-linejoin': "round",
    'aria-hidden': "true",
    ...{ class: "size-4" },
    'data-slot': "close-button-icon",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
    d: "M18 6 6 18",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
    d: "m6 6 12 12",
});
/** @type {__VLS_StyleScopedClasses['size-4']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0;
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
