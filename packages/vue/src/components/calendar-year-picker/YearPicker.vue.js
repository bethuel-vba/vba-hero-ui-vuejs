import { YearPickerRoot } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = defineProps();
const emit = defineEmits();
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.YearPickerRoot;
/** @type {[typeof __VLS_components.YearPickerRoot, typeof __VLS_components.YearPickerRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onUpdate:placeholder': {} },
    modelValue: (props.modelValue),
    defaultValue: (props.defaultValue),
    placeholder: (props.placeholder),
    minValue: (props.minValue),
    maxValue: (props.maxValue),
    locale: (props.locale),
    disabled: (props.disabled),
    readonly: (props.readonly),
    isYearDisabled: (props.isYearDisabled),
    isYearUnavailable: (props.isYearUnavailable),
    ...{ class: (__VLS_ctx.cn('calendar-year-picker', props.class)) },
    dataOpen: (props.open ? 'true' : undefined),
    dataSlot: "calendar-year-picker",
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onUpdate:placeholder': {} },
    modelValue: (props.modelValue),
    defaultValue: (props.defaultValue),
    placeholder: (props.placeholder),
    minValue: (props.minValue),
    maxValue: (props.maxValue),
    locale: (props.locale),
    disabled: (props.disabled),
    readonly: (props.readonly),
    isYearDisabled: (props.isYearDisabled),
    isYearUnavailable: (props.isYearUnavailable),
    ...{ class: (__VLS_ctx.cn('calendar-year-picker', props.class)) },
    dataOpen: (props.open ? 'true' : undefined),
    dataSlot: "calendar-year-picker",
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
    'onUpdate:placeholder': (...[$event]) => {
        __VLS_ctx.emit('update:placeholder', $event);
    }
};
var __VLS_9 = {};
{
    const { default: __VLS_thisSlot } = __VLS_3.slots;
    const [slotProps] = __VLS_getSlotParams(__VLS_thisSlot);
    var __VLS_10 = {
        ...(slotProps),
    };
    __VLS_3.slots['' /* empty slot name completion */];
}
var __VLS_3;
// @ts-ignore
var __VLS_11 = __VLS_10;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            YearPickerRoot: YearPickerRoot,
            cn: cn,
            emit: emit,
        };
    },
    __typeEmits: {},
    __typeProps: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
