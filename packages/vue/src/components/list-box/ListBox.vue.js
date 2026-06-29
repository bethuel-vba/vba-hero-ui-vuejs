import { computed } from 'vue';
import { ListboxRoot } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {
    multiple: false,
    highlightOnHover: true,
    orientation: 'vertical',
});
const emit = defineEmits();
const isMultiple = computed(() => props.multiple || props.selectionMode === 'multiple');
/**
 * CRITICAL reka gotcha: never bind modelValue/defaultValue to undefined or the Root
 * flips into a broken "controlled with undefined" mode. Omit undefined keys.
 */
const rootProps = computed(() => {
    const p = {};
    if (props.modelValue !== undefined)
        p.modelValue = props.modelValue;
    if (props.defaultValue !== undefined)
        p.defaultValue = props.defaultValue;
    if (props.disabled !== undefined)
        p.disabled = props.disabled;
    return p;
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    multiple: false,
    highlightOnHover: true,
    orientation: 'vertical',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ListboxRoot;
/** @type {[typeof __VLS_components.ListboxRoot, typeof __VLS_components.ListboxRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    dataSlot: "list-box",
    ...{ class: (__VLS_ctx.cn('list-box', props.class)) },
    multiple: (__VLS_ctx.isMultiple),
    highlightOnHover: (__VLS_ctx.highlightOnHover),
    orientation: (__VLS_ctx.orientation),
    ...({ ...__VLS_ctx.rootProps, ...__VLS_ctx.$attrs }),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    dataSlot: "list-box",
    ...{ class: (__VLS_ctx.cn('list-box', props.class)) },
    multiple: (__VLS_ctx.isMultiple),
    highlightOnHover: (__VLS_ctx.highlightOnHover),
    orientation: (__VLS_ctx.orientation),
    ...({ ...__VLS_ctx.rootProps, ...__VLS_ctx.$attrs }),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    'onUpdate:modelValue': (...[$event]) => {
        __VLS_ctx.emit('update:modelValue', $event);
    }
};
var __VLS_8 = {};
__VLS_3.slots.default;
var __VLS_9 = {};
var __VLS_3;
// @ts-ignore
var __VLS_10 = __VLS_9;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ListboxRoot: ListboxRoot,
            cn: cn,
            emit: emit,
            isMultiple: isMultiple,
            rootProps: rootProps,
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
