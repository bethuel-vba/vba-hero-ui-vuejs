import { computed } from 'vue';
import { tv } from '@heroui-vue/core';
const alertVariants = tv({
    base: 'alert',
    variants: {
        color: {
            default: 'alert--default',
            accent: 'alert--accent',
            success: 'alert--success',
            warning: 'alert--warning',
            danger: 'alert--danger',
        },
    },
    defaultVariants: { color: 'default' },
});
const props = withDefaults(defineProps(), { color: 'default' });
const classes = computed(() => alertVariants({ color: props.color, class: props.class }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ color: 'default' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.classes) },
    'data-slot': "alert-root",
    role: "alert",
});
if (__VLS_ctx.$slots.icon) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "alert__indicator" },
        'data-slot': "alert-indicator",
    });
    var __VLS_0 = {};
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "alert__content" },
    'data-slot': "alert-content",
});
var __VLS_2 = {};
if (__VLS_ctx.$slots.action) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "alert__action" },
    });
    var __VLS_4 = {};
}
/** @type {__VLS_StyleScopedClasses['alert__indicator']} */ ;
/** @type {__VLS_StyleScopedClasses['alert__content']} */ ;
/** @type {__VLS_StyleScopedClasses['alert__action']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0, __VLS_3 = __VLS_2, __VLS_5 = __VLS_4;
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
