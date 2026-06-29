import { AccordionRoot } from 'reka-ui';
import { computed } from 'vue';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), { type: 'single', collapsible: true, variant: 'default' });
const emit = defineEmits();
const accordionClass = computed(() => cn('accordion', props.variant === 'surface' ? 'accordion--surface' : '', props.class));
// CRITICAL reka gotcha: never bind modelValue/defaultValue to undefined.
// Build a props object that only includes the keys actually provided.
const rootProps = computed(() => {
    const p = { type: props.type, collapsible: props.collapsible };
    if (props.modelValue !== undefined)
        p.modelValue = props.modelValue;
    if (props.defaultValue !== undefined)
        p.defaultValue = props.defaultValue;
    return p;
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ type: 'single', collapsible: true, variant: 'default' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.AccordionRoot;
/** @type {[typeof __VLS_components.AccordionRoot, typeof __VLS_components.AccordionRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ class: (__VLS_ctx.accordionClass) },
    dataSlot: "accordion",
    ...({ ...__VLS_ctx.rootProps, ...__VLS_ctx.$attrs }),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ class: (__VLS_ctx.accordionClass) },
    dataSlot: "accordion",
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
            AccordionRoot: AccordionRoot,
            emit: emit,
            accordionClass: accordionClass,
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
