import { CheckboxRoot, CheckboxIndicator } from 'reka-ui';
import { computed, useSlots } from 'vue';
const props = withDefaults(defineProps(), { color: 'accent', variant: 'primary', disabled: false });
const emit = defineEmits();
const slots = useSlots();
const rootClass = computed(() => [
    'checkbox',
    props.variant !== 'primary' ? `checkbox--${props.variant}` : '',
    props.color !== 'accent' ? `checkbox--${props.color}` : '',
    props.class,
]
    .filter(Boolean)
    .join(' '));
const isIndeterminate = computed(() => props.modelValue === 'indeterminate');
const isChecked = computed(() => props.modelValue === true);
const hasContent = computed(() => !!slots.default || !!slots.label || !!slots.description);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ color: 'accent', variant: 'primary', disabled: false });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.CheckboxRoot;
/** @type {[typeof __VLS_components.CheckboxRoot, typeof __VLS_components.CheckboxRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:checked': {} },
    ...{ class: (__VLS_ctx.rootClass) },
    dataSlot: "checkbox",
    checked: (__VLS_ctx.modelValue),
    defaultChecked: (__VLS_ctx.defaultChecked),
    disabled: (__VLS_ctx.disabled),
    required: (__VLS_ctx.required),
    id: (__VLS_ctx.id),
    name: (__VLS_ctx.name),
    value: (__VLS_ctx.value),
    dataIndeterminate: (__VLS_ctx.isIndeterminate ? 'true' : undefined),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:checked': {} },
    ...{ class: (__VLS_ctx.rootClass) },
    dataSlot: "checkbox",
    checked: (__VLS_ctx.modelValue),
    defaultChecked: (__VLS_ctx.defaultChecked),
    disabled: (__VLS_ctx.disabled),
    required: (__VLS_ctx.required),
    id: (__VLS_ctx.id),
    name: (__VLS_ctx.name),
    value: (__VLS_ctx.value),
    dataIndeterminate: (__VLS_ctx.isIndeterminate ? 'true' : undefined),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    'onUpdate:checked': (...[$event]) => {
        __VLS_ctx.emit('update:modelValue', $event);
    }
};
var __VLS_8 = {};
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "checkbox__control" },
    'data-slot': "checkbox-control",
});
const __VLS_9 = {}.CheckboxIndicator;
/** @type {[typeof __VLS_components.CheckboxIndicator, typeof __VLS_components.CheckboxIndicator, ]} */ ;
// @ts-ignore
const __VLS_10 = __VLS_asFunctionalComponent(__VLS_9, new __VLS_9({
    ...{ class: "checkbox__indicator" },
    dataSlot: "checkbox-indicator",
    forceMount: true,
}));
const __VLS_11 = __VLS_10({
    ...{ class: "checkbox__indicator" },
    dataSlot: "checkbox-indicator",
    forceMount: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_10));
__VLS_12.slots.default;
if (__VLS_ctx.isIndeterminate) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
        'aria-hidden': "true",
        'data-slot': "checkbox-default-indicator--indeterminate",
        fill: "none",
        stroke: "currentColor",
        'stroke-linecap': "round",
        'stroke-width': "3",
        viewBox: "0 0 24 24",
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.line)({
        x1: "21",
        x2: "3",
        y1: "12",
        y2: "12",
    });
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
        'aria-hidden': "true",
        'data-slot': "checkbox-default-indicator--checkmark",
        fill: "none",
        stroke: "currentColor",
        'stroke-dasharray': (22),
        'stroke-dashoffset': (__VLS_ctx.isChecked ? 44 : 66),
        'stroke-linecap': "round",
        'stroke-linejoin': "round",
        'stroke-width': "2",
        viewBox: "0 0 17 18",
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.polyline)({
        points: "1 9 7 14 15 4",
    });
}
var __VLS_12;
if (__VLS_ctx.hasContent) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "checkbox__content" },
        'data-slot': "checkbox-content",
    });
    var __VLS_13 = {};
    if (__VLS_ctx.slots.label) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            'data-slot': "label",
        });
        var __VLS_15 = {};
    }
    if (__VLS_ctx.slots.description) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            'data-slot': "description",
        });
        var __VLS_17 = {};
    }
}
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['checkbox__control']} */ ;
/** @type {__VLS_StyleScopedClasses['checkbox__indicator']} */ ;
/** @type {__VLS_StyleScopedClasses['checkbox__content']} */ ;
// @ts-ignore
var __VLS_14 = __VLS_13, __VLS_16 = __VLS_15, __VLS_18 = __VLS_17;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            CheckboxRoot: CheckboxRoot,
            CheckboxIndicator: CheckboxIndicator,
            emit: emit,
            slots: slots,
            rootClass: rootClass,
            isIndeterminate: isIndeterminate,
            isChecked: isChecked,
            hasContent: hasContent,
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
