import { computed } from 'vue';
const props = withDefaults(defineProps(), {
    animation: 'shimmer',
});
const classes = computed(() => ['skeleton', `skeleton--${props.animation}`, props.class].filter(Boolean).join(' '));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    animation: 'shimmer',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: (__VLS_ctx.classes) },
    ...{ style: ({ width: __VLS_ctx.width, height: __VLS_ctx.height }) },
    'aria-hidden': "true",
});
var __VLS_0 = {};
// @ts-ignore
var __VLS_1 = __VLS_0;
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
