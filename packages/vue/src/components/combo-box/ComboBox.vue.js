import { computed } from 'vue';
import { ComboboxRoot } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), { variant: 'primary', fullWidth: false });
const emit = defineEmits();
const rootClass = computed(() => cn('combo-box', props.fullWidth && 'combo-box--full-width', props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ variant: 'primary', fullWidth: false });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ComboboxRoot;
/** @type {[typeof __VLS_components.ComboboxRoot, typeof __VLS_components.ComboboxRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onUpdate:open': {} },
    dataSlot: "combo-box",
    ...{ class: (__VLS_ctx.rootClass) },
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    multiple: (__VLS_ctx.multiple),
    disabled: (__VLS_ctx.disabled),
    ignoreFilter: (__VLS_ctx.ignoreFilter),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onUpdate:open': {} },
    dataSlot: "combo-box",
    ...{ class: (__VLS_ctx.rootClass) },
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    multiple: (__VLS_ctx.multiple),
    disabled: (__VLS_ctx.disabled),
    ignoreFilter: (__VLS_ctx.ignoreFilter),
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
    'onUpdate:open': (...[$event]) => {
        __VLS_ctx.emit('update:open', $event);
    }
};
var __VLS_9 = {};
__VLS_3.slots.default;
var __VLS_10 = {};
var __VLS_3;
// @ts-ignore
var __VLS_11 = __VLS_10;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ComboboxRoot: ComboboxRoot,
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
