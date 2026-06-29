import { computed } from 'vue';
import { meterVariants } from './meter.styles';
const props = withDefaults(defineProps(), {
    value: 0,
    minValue: 0,
    maxValue: 100,
    color: 'accent',
    size: 'md',
});
const styles = computed(() => meterVariants({ color: props.color, size: props.size }));
const baseClass = computed(() => styles.value.base({ class: props.class }));
const percentage = computed(() => {
    const range = props.maxValue - props.minValue;
    if (range <= 0)
        return 0;
    const pct = ((props.value - props.minValue) / range) * 100;
    return Math.min(100, Math.max(0, pct));
});
const valueText = computed(() => props.valueText ?? `${Math.round(percentage.value)}%`);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    value: 0,
    minValue: 0,
    maxValue: 100,
    color: 'accent',
    size: 'md',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.baseClass) },
    'data-slot': "meter",
    role: "meter",
    'aria-valuenow': (__VLS_ctx.value),
    'aria-valuemin': (__VLS_ctx.minValue),
    'aria-valuemax': (__VLS_ctx.maxValue),
    'aria-valuetext': (__VLS_ctx.valueText),
    'aria-label': (__VLS_ctx.label),
});
var __VLS_0 = {
    percentage: (__VLS_ctx.percentage),
    valueText: (__VLS_ctx.valueText),
};
if (__VLS_ctx.label) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        'data-slot': "label",
    });
    (__VLS_ctx.label);
}
if (!__VLS_ctx.hideOutput) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: (__VLS_ctx.styles.output()) },
        'data-slot': "meter-output",
    });
    (__VLS_ctx.valueText);
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.styles.track()) },
    'data-slot': "meter-track",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.styles.fill()) },
    'data-slot': "meter-fill",
    ...{ style: ({ width: `${__VLS_ctx.percentage}%` }) },
});
// @ts-ignore
var __VLS_1 = __VLS_0;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            styles: styles,
            baseClass: baseClass,
            percentage: percentage,
            valueText: valueText,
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
