import { computed } from 'vue';
const props = withDefaults(defineProps(), { value: 0, max: 100, color: 'accent', size: 'md' });
const percentage = computed(() => Math.min(100, Math.max(0, (props.value / props.max) * 100)));
const barClass = computed(() => ['progress-bar', props.color !== 'accent' ? `progress-bar--${props.color}` : '', props.size !== 'md' ? `progress-bar--${props.size}` : '', props.class].filter(Boolean).join(' '));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ value: 0, max: 100, color: 'accent', size: 'md' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.barClass) },
    role: "progressbar",
    'aria-valuenow': (__VLS_ctx.value),
    'aria-valuemax': (__VLS_ctx.max),
    'aria-valuemin': (0),
    'aria-label': (__VLS_ctx.label),
});
if (__VLS_ctx.label) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        'data-slot': "label",
    });
    (__VLS_ctx.label);
}
if (__VLS_ctx.showValue) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "progress-bar__output" },
    });
    (Math.round(__VLS_ctx.percentage));
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "progress-bar__track" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div)({
    ...{ class: "progress-bar__fill" },
    ...{ style: ({ width: `${__VLS_ctx.percentage}%` }) },
});
/** @type {__VLS_StyleScopedClasses['progress-bar__output']} */ ;
/** @type {__VLS_StyleScopedClasses['progress-bar__track']} */ ;
/** @type {__VLS_StyleScopedClasses['progress-bar__fill']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            percentage: percentage,
            barClass: barClass,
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
