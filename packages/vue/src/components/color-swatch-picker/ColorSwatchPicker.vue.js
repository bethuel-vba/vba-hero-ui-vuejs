import { ColorSwatchPickerRoot } from 'reka-ui';
import { computed, provide } from 'vue';
import { colorSwatchPickerVariants } from './color-swatch-picker.styles';
import { COLOR_SWATCH_PICKER_SLOTS } from './context';
defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps(), { layout: 'grid', size: 'md', variant: 'circle' });
const emit = defineEmits();
const slots = computed(() => colorSwatchPickerVariants({ layout: props.layout, size: props.size, variant: props.variant }));
provide(COLOR_SWATCH_PICKER_SLOTS, slots);
const baseClass = computed(() => slots.value.base({ class: props.class }));
/**
 * Only forward props that are actually set. Binding reka's `modelValue`/etc. to
 * `undefined` puts the root into a broken half-controlled state. Omitting them
 * keeps it cleanly uncontrolled.
 */
const rootProps = computed(() => {
    const p = {};
    const keys = ['modelValue', 'defaultValue', 'multiple', 'orientation', 'dir', 'disabled'];
    for (const k of keys) {
        const v = props[k];
        if (v !== undefined && v !== null)
            p[k] = v;
    }
    return p;
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ layout: 'grid', size: 'md', variant: 'circle' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ColorSwatchPickerRoot;
/** @type {[typeof __VLS_components.ColorSwatchPickerRoot, typeof __VLS_components.ColorSwatchPickerRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ class: (__VLS_ctx.baseClass) },
    dataSlot: "color-swatch-picker",
    ...({ ...__VLS_ctx.rootProps, ...__VLS_ctx.$attrs }),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ class: (__VLS_ctx.baseClass) },
    dataSlot: "color-swatch-picker",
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
            ColorSwatchPickerRoot: ColorSwatchPickerRoot,
            emit: emit,
            baseClass: baseClass,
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
