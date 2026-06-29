import { computed } from 'vue';
import { Toggle } from 'reka-ui';
import { tv } from '@heroui-vue/core';
const toggleButtonVariants = tv({
    base: 'toggle-button',
    variants: {
        variant: {
            default: 'toggle-button--default',
            ghost: 'toggle-button--ghost',
        },
        size: {
            sm: 'toggle-button--sm',
            md: 'toggle-button--md',
            lg: 'toggle-button--lg',
        },
        isIconOnly: {
            true: 'toggle-button--icon-only',
        },
    },
    defaultVariants: { variant: 'default', size: 'md', isIconOnly: false },
});
const props = withDefaults(defineProps(), {
    variant: 'default',
    size: 'md',
    isIconOnly: false,
});
const emit = defineEmits();
const classes = computed(() => toggleButtonVariants({
    variant: props.variant,
    size: props.size,
    isIconOnly: props.isIconOnly,
    class: props.class,
}));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    variant: 'default',
    size: 'md',
    isIconOnly: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.Toggle;
/** @type {[typeof __VLS_components.Toggle, typeof __VLS_components.Toggle, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:pressed': {} },
    ...{ class: (__VLS_ctx.classes) },
    dataSlot: "toggle-button",
    pressed: (__VLS_ctx.pressed),
    defaultValue: (__VLS_ctx.defaultValue),
    disabled: (__VLS_ctx.disabled),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:pressed': {} },
    ...{ class: (__VLS_ctx.classes) },
    dataSlot: "toggle-button",
    pressed: (__VLS_ctx.pressed),
    defaultValue: (__VLS_ctx.defaultValue),
    disabled: (__VLS_ctx.disabled),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    'onUpdate:pressed': (...[$event]) => {
        __VLS_ctx.emit('update:pressed', $event);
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
            Toggle: Toggle,
            emit: emit,
            classes: classes,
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
