import { SliderRoot, SliderTrack, SliderRange, SliderThumb } from 'reka-ui';
import { computed } from 'vue';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {
    min: 0,
    max: 100,
    step: 1,
    orientation: 'horizontal',
    disabled: false,
});
const emit = defineEmits();
const rootClass = computed(() => cn('slider', props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    min: 0,
    max: 100,
    step: 1,
    orientation: 'horizontal',
    disabled: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.SliderRoot;
/** @type {[typeof __VLS_components.SliderRoot, typeof __VLS_components.SliderRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onValueCommit': {} },
    ...{ class: (__VLS_ctx.rootClass) },
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    min: (__VLS_ctx.min),
    max: (__VLS_ctx.max),
    step: (__VLS_ctx.step),
    minStepsBetweenThumbs: (__VLS_ctx.minStepsBetweenThumbs),
    disabled: (__VLS_ctx.disabled),
    orientation: (__VLS_ctx.orientation),
    inverted: (__VLS_ctx.inverted),
    name: (__VLS_ctx.name),
    dataSlot: "slider",
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onValueCommit': {} },
    ...{ class: (__VLS_ctx.rootClass) },
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    min: (__VLS_ctx.min),
    max: (__VLS_ctx.max),
    step: (__VLS_ctx.step),
    minStepsBetweenThumbs: (__VLS_ctx.minStepsBetweenThumbs),
    disabled: (__VLS_ctx.disabled),
    orientation: (__VLS_ctx.orientation),
    inverted: (__VLS_ctx.inverted),
    name: (__VLS_ctx.name),
    dataSlot: "slider",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    'onUpdate:modelValue': (...[$event]) => {
        __VLS_ctx.emit('update:modelValue', $event);
    }
};
const __VLS_8 = {
    onValueCommit: (...[$event]) => {
        __VLS_ctx.emit('valueCommit', $event);
    }
};
var __VLS_9 = {};
__VLS_3.slots.default;
if (__VLS_ctx.label) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        'data-slot': "label",
    });
    (__VLS_ctx.label);
}
if (__VLS_ctx.showOutput) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.output, __VLS_intrinsicElements.output)({
        ...{ class: "slider__output" },
    });
    ((__VLS_ctx.modelValue ?? __VLS_ctx.defaultValue ?? []).join(' – '));
}
const __VLS_10 = {}.SliderTrack;
/** @type {[typeof __VLS_components.SliderTrack, typeof __VLS_components.SliderTrack, ]} */ ;
// @ts-ignore
const __VLS_11 = __VLS_asFunctionalComponent(__VLS_10, new __VLS_10({
    ...{ class: "slider__track" },
    dataSlot: "slider-track",
}));
const __VLS_12 = __VLS_11({
    ...{ class: "slider__track" },
    dataSlot: "slider-track",
}, ...__VLS_functionalComponentArgsRest(__VLS_11));
__VLS_13.slots.default;
const __VLS_14 = {}.SliderRange;
/** @type {[typeof __VLS_components.SliderRange, ]} */ ;
// @ts-ignore
const __VLS_15 = __VLS_asFunctionalComponent(__VLS_14, new __VLS_14({
    ...{ class: "slider__fill" },
    dataSlot: "slider-fill",
}));
const __VLS_16 = __VLS_15({
    ...{ class: "slider__fill" },
    dataSlot: "slider-fill",
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
for (const [_, i] of __VLS_getVForSourceType(((__VLS_ctx.modelValue ?? __VLS_ctx.defaultValue ?? [__VLS_ctx.min])))) {
    const __VLS_18 = {}.SliderThumb;
    /** @type {[typeof __VLS_components.SliderThumb, ]} */ ;
    // @ts-ignore
    const __VLS_19 = __VLS_asFunctionalComponent(__VLS_18, new __VLS_18({
        key: (i),
        ...{ class: "slider__thumb" },
        dataSlot: "slider-thumb",
    }));
    const __VLS_20 = __VLS_19({
        key: (i),
        ...{ class: "slider__thumb" },
        dataSlot: "slider-thumb",
    }, ...__VLS_functionalComponentArgsRest(__VLS_19));
}
var __VLS_13;
var __VLS_22 = {};
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['slider__output']} */ ;
/** @type {__VLS_StyleScopedClasses['slider__track']} */ ;
/** @type {__VLS_StyleScopedClasses['slider__fill']} */ ;
/** @type {__VLS_StyleScopedClasses['slider__thumb']} */ ;
// @ts-ignore
var __VLS_23 = __VLS_22;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            SliderRoot: SliderRoot,
            SliderTrack: SliderTrack,
            SliderRange: SliderRange,
            SliderThumb: SliderThumb,
            emit: emit,
            rootClass: rootClass,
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
