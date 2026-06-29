import { computed } from 'vue';
const props = withDefaults(defineProps(), { value: 0, max: 100, size: 'md', color: 'accent' });
const CENTER = 18;
const STROKE_WIDTH = 4;
const RADIUS = CENTER - STROKE_WIDTH / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const percentage = computed(() => Math.min(100, Math.max(0, (props.value / props.max) * 100)));
const strokeDashoffset = computed(() => CIRCUMFERENCE - (percentage.value / 100) * CIRCUMFERENCE);
const rootClass = computed(() => ['progress-circle', props.size !== 'md' ? `progress-circle--${props.size}` : '', props.color !== 'accent' ? `progress-circle--${props.color}` : '', props.class]
    .filter(Boolean)
    .join(' '));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ value: 0, max: 100, size: 'md', color: 'accent' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.rootClass) },
    role: "progressbar",
    'aria-valuenow': (__VLS_ctx.value),
    'aria-valuemax': (__VLS_ctx.max),
    'aria-valuemin': (0),
    'aria-label': (__VLS_ctx.label),
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    ...{ class: "progress-circle__track" },
    viewBox: (`0 0 ${__VLS_ctx.CENTER * 2} ${__VLS_ctx.CENTER * 2}`),
    fill: "none",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.circle)({
    ...{ class: "progress-circle__track-circle" },
    cx: (__VLS_ctx.CENTER),
    cy: (__VLS_ctx.CENTER),
    r: (__VLS_ctx.RADIUS),
    'stroke-width': (__VLS_ctx.STROKE_WIDTH),
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.circle)({
    ...{ class: "progress-circle__fill-circle" },
    cx: (__VLS_ctx.CENTER),
    cy: (__VLS_ctx.CENTER),
    r: (__VLS_ctx.RADIUS),
    'stroke-width': (__VLS_ctx.STROKE_WIDTH),
    'stroke-dasharray': (__VLS_ctx.CIRCUMFERENCE),
    'stroke-dashoffset': (__VLS_ctx.strokeDashoffset),
    'stroke-linecap': "round",
    transform: (`rotate(-90 ${__VLS_ctx.CENTER} ${__VLS_ctx.CENTER})`),
});
if (__VLS_ctx.showValue) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "progress-circle__label" },
    });
    (Math.round(__VLS_ctx.percentage));
}
/** @type {__VLS_StyleScopedClasses['progress-circle__track']} */ ;
/** @type {__VLS_StyleScopedClasses['progress-circle__track-circle']} */ ;
/** @type {__VLS_StyleScopedClasses['progress-circle__fill-circle']} */ ;
/** @type {__VLS_StyleScopedClasses['progress-circle__label']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            CENTER: CENTER,
            STROKE_WIDTH: STROKE_WIDTH,
            RADIUS: RADIUS,
            CIRCUMFERENCE: CIRCUMFERENCE,
            percentage: percentage,
            strokeDashoffset: strokeDashoffset,
            rootClass: rootClass,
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
