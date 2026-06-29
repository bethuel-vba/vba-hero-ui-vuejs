import { computed } from 'vue';
import { spinnerVariants } from './spinner.styles';
const props = withDefaults(defineProps(), {
    size: 'md',
    color: 'accent',
});
const classes = computed(() => spinnerVariants({ size: props.size, color: props.color, class: props.class }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    size: 'md',
    color: 'accent',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: (__VLS_ctx.classes) },
    'aria-label': (__VLS_ctx.label ?? 'Loading'),
    role: "status",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    viewBox: "0 0 24 24",
    fill: "none",
    'aria-hidden': "true",
    ...{ class: "size-full" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.circle)({
    cx: "12",
    cy: "12",
    r: "10",
    stroke: "currentColor",
    'stroke-width': "3",
    'stroke-linecap': "round",
    'stroke-dasharray': "40 60",
});
/** @type {__VLS_StyleScopedClasses['size-full']} */ ;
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
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
    props: {},
});
; /* PartiallyEnd: #4569/main.vue */
