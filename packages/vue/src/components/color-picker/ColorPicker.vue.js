import { PopoverRoot } from 'reka-ui';
import { computed } from 'vue';
import { colorPickerVariants } from './color-picker.styles';
defineOptions({ inheritAttrs: false });
const props = defineProps();
const emit = defineEmits();
const slots = colorPickerVariants();
const baseClass = computed(() => slots.base({ class: props.class }));
/**
 * Only forward props that are actually set. Binding reka PopoverRoot's
 * `open`/`defaultOpen` to `undefined` puts it into a broken half-controlled
 * state where the popover never opens. Omitting them keeps it uncontrolled.
 */
const rootProps = computed(() => {
    const p = {};
    if (props.open !== undefined)
        p.open = props.open;
    if (props.defaultOpen !== undefined)
        p.defaultOpen = props.defaultOpen;
    return p;
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.PopoverRoot;
/** @type {[typeof __VLS_components.PopoverRoot, typeof __VLS_components.PopoverRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:open': {} },
    ...(__VLS_ctx.rootProps),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:open': {} },
    ...(__VLS_ctx.rootProps),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    'onUpdate:open': (...[$event]) => {
        __VLS_ctx.emit('update:open', $event);
    }
};
var __VLS_8 = {};
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.baseClass) },
    'data-slot': "color-picker",
});
var __VLS_9 = {};
var __VLS_3;
// @ts-ignore
var __VLS_10 = __VLS_9;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            PopoverRoot: PopoverRoot,
            emit: emit,
            baseClass: baseClass,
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
