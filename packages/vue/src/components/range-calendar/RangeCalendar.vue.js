import { computed } from 'vue';
import { RangeCalendarRoot } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = defineProps();
const emit = defineEmits();
/**
 * Only forward props that are actually set. Binding reka's `modelValue`/etc. to
 * `undefined` puts the root into a broken half-controlled state where selection
 * silently breaks. Omitting them keeps it cleanly uncontrolled.
 */
const rootProps = computed(() => {
    const p = {};
    const keys = [
        'modelValue', 'defaultValue', 'placeholder', 'minValue', 'maxValue', 'locale',
        'isDateDisabled', 'isDateUnavailable', 'disabled', 'readonly', 'fixedWeeks',
        'numberOfMonths', 'weekStartsOn', 'allowNonContiguousRanges',
    ];
    for (const k of keys) {
        const v = props[k];
        if (v !== undefined && v !== null)
            p[k] = v;
    }
    return p;
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.RangeCalendarRoot;
/** @type {[typeof __VLS_components.RangeCalendarRoot, typeof __VLS_components.RangeCalendarRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onUpdate:placeholder': {} },
    ...(__VLS_ctx.rootProps),
    ...{ class: (__VLS_ctx.cn('range-calendar', props.class)) },
    dataSlot: "range-calendar",
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onUpdate:placeholder': {} },
    ...(__VLS_ctx.rootProps),
    ...{ class: (__VLS_ctx.cn('range-calendar', props.class)) },
    dataSlot: "range-calendar",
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
            RangeCalendarRoot: RangeCalendarRoot,
            cn: cn,
            emit: emit,
            rootProps: rootProps,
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
