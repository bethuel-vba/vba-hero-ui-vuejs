import { ColorSliderRoot } from 'reka-ui';
import { computed } from 'vue';
import { colorSliderVariants } from './color-slider.styles';
defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps(), { orientation: 'horizontal' });
const emit = defineEmits();
const slots = colorSliderVariants();
const baseClass = computed(() => slots.base({ class: props.class }));
/**
 * Only forward props that are actually set. Binding reka's `modelValue`/etc. to
 * `undefined` puts the root into a broken half-controlled state. Omitting them
 * keeps it cleanly uncontrolled. `channel`/`orientation` are always defined.
 */
const rootProps = computed(() => {
    const p = {};
    const keys = ['modelValue', 'defaultValue', 'colorSpace', 'dir', 'inverted', 'disabled', 'step'];
    for (const k of keys) {
        const v = props[k];
        if (v !== undefined && v !== null)
            p[k] = v;
    }
    return p;
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ orientation: 'horizontal' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ColorSliderRoot;
/** @type {[typeof __VLS_components.ColorSliderRoot, typeof __VLS_components.ColorSliderRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onUpdate:color': {} },
    ...{ 'onChange': {} },
    ...{ 'onChangeEnd': {} },
    ...{ class: (__VLS_ctx.baseClass) },
    dataSlot: "color-slider",
    channel: (__VLS_ctx.channel),
    orientation: (__VLS_ctx.orientation),
    ...({ ...__VLS_ctx.rootProps, ...__VLS_ctx.$attrs }),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onUpdate:color': {} },
    ...{ 'onChange': {} },
    ...{ 'onChangeEnd': {} },
    ...{ class: (__VLS_ctx.baseClass) },
    dataSlot: "color-slider",
    channel: (__VLS_ctx.channel),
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
const __VLS_8 = {
    'onUpdate:color': (...[$event]) => {
        __VLS_ctx.emit('update:color', $event);
    }
};
const __VLS_9 = {
    onChange: (...[$event]) => {
        __VLS_ctx.emit('change', $event);
    }
};
const __VLS_10 = {
    onChangeEnd: (...[$event]) => {
        __VLS_ctx.emit('changeEnd', $event);
    }
};
var __VLS_11 = {};
__VLS_3.slots.default;
var __VLS_12 = {};
var __VLS_3;
// @ts-ignore
var __VLS_13 = __VLS_12;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ColorSliderRoot: ColorSliderRoot,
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
