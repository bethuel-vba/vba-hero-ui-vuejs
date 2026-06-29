import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), { status: 'default' });
const emit = defineEmits();
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ status: 'default' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.cn('toast', __VLS_ctx.status !== 'default' && `toast--${__VLS_ctx.status}`, props.class)) },
    'data-slot': "toast",
    'data-frontmost': "true",
    ...{ style: {} },
    role: "status",
    'aria-live': "polite",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "toast__indicator" },
    'data-slot': "toast-indicator",
});
var __VLS_0 = {};
if (__VLS_ctx.status === 'success') {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
        'data-slot': "toast-default-icon",
        viewBox: "0 0 16 16",
        fill: "currentColor",
        'aria-hidden': "true",
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
        'fill-rule': "evenodd",
        d: "M8 15A7 7 0 108 1a7 7 0 000 14zm3.36-8.86a.75.75 0 10-1.22-.88L7.3 9.23 5.84 7.77a.75.75 0 10-1.06 1.06l2.06 2.06a.75.75 0 001.15-.1l3.37-4.65z",
        'clip-rule': "evenodd",
    });
}
else if (__VLS_ctx.status === 'warning') {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
        'data-slot': "toast-default-icon",
        viewBox: "0 0 16 16",
        fill: "currentColor",
        'aria-hidden': "true",
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
        'fill-rule': "evenodd",
        d: "M7.13 2.3a1 1 0 011.74 0l5.6 9.7a1 1 0 01-.87 1.5H2.4a1 1 0 01-.87-1.5l5.6-9.7zM8 5.5a.75.75 0 01.75.75v3a.75.75 0 01-1.5 0v-3A.75.75 0 018 5.5zm0 6.5a.9.9 0 100-1.8.9.9 0 000 1.8z",
        'clip-rule': "evenodd",
    });
}
else if (__VLS_ctx.status === 'danger') {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
        'data-slot': "toast-default-icon",
        viewBox: "0 0 16 16",
        fill: "currentColor",
        'aria-hidden': "true",
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
        'fill-rule': "evenodd",
        d: "M8 15A7 7 0 108 1a7 7 0 000 14zM8 4.25a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0V5A.75.75 0 018 4.25zM8 12a.9.9 0 100-1.8.9.9 0 000 1.8z",
        'clip-rule': "evenodd",
    });
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
        'data-slot': "toast-default-icon",
        viewBox: "0 0 16 16",
        fill: "currentColor",
        'aria-hidden': "true",
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
        'fill-rule': "evenodd",
        d: "M8 15A7 7 0 108 1a7 7 0 000 14zM8 4a.9.9 0 100 1.8A.9.9 0 008 4zm.75 3.5a.75.75 0 00-1.5 0v3.5a.75.75 0 001.5 0v-3.5z",
        'clip-rule': "evenodd",
    });
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "toast__content" },
    'data-slot': "toast-content",
});
if (__VLS_ctx.title || __VLS_ctx.$slots.default) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "toast__title" },
        'data-slot': "toast-title",
    });
    var __VLS_2 = {};
    (__VLS_ctx.title);
}
if (__VLS_ctx.description || __VLS_ctx.$slots.description) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "toast__description" },
        'data-slot': "toast-description",
    });
    var __VLS_4 = {};
    (__VLS_ctx.description);
}
var __VLS_6 = {};
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.emit('close');
        } },
    type: "button",
    ...{ class: "toast__close-button close-button" },
    'data-slot': "toast-close-button",
    'aria-label': "Close",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    'data-slot': "close-button-icon",
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    'stroke-width': "1.5",
    'aria-hidden': "true",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
    d: "M4 4l8 8M12 4l-8 8",
    'stroke-linecap': "round",
});
/** @type {__VLS_StyleScopedClasses['toast__indicator']} */ ;
/** @type {__VLS_StyleScopedClasses['toast__content']} */ ;
/** @type {__VLS_StyleScopedClasses['toast__title']} */ ;
/** @type {__VLS_StyleScopedClasses['toast__description']} */ ;
/** @type {__VLS_StyleScopedClasses['toast__close-button']} */ ;
/** @type {__VLS_StyleScopedClasses['close-button']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0, __VLS_3 = __VLS_2, __VLS_5 = __VLS_4, __VLS_7 = __VLS_6;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            cn: cn,
            emit: emit,
        };
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
