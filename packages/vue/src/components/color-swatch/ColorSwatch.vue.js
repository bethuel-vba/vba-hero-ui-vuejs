import { ColorSwatch as RekaColorSwatch, colorToString, normalizeColor } from 'reka-ui';
import { computed } from 'vue';
import { colorSwatchVariants } from './color-swatch.styles';
defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps(), { shape: 'circle', size: 'md' });
const swatchClass = computed(() => colorSwatchVariants({ shape: props.shape, size: props.size, class: props.class }));
const colorCss = computed(() => {
    if (!props.color)
        return 'transparent';
    try {
        return colorToString(normalizeColor(props.color), 'rgb');
    }
    catch {
        return typeof props.color === 'string' ? props.color : 'transparent';
    }
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ shape: 'circle', size: 'md' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.RekaColorSwatch;
/** @type {[typeof __VLS_components.RekaColorSwatch, typeof __VLS_components.RekaColorSwatch, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    color: (__VLS_ctx.color),
    label: (__VLS_ctx.label),
    ...{ class: (__VLS_ctx.swatchClass) },
    dataSlot: "color-swatch",
    ...{ style: ({ '--color-swatch-current': __VLS_ctx.colorCss }) },
}));
const __VLS_2 = __VLS_1({
    color: (__VLS_ctx.color),
    label: (__VLS_ctx.label),
    ...{ class: (__VLS_ctx.swatchClass) },
    dataSlot: "color-swatch",
    ...{ style: ({ '--color-swatch-current': __VLS_ctx.colorCss }) },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
var __VLS_5 = {};
var __VLS_3;
// @ts-ignore
var __VLS_6 = __VLS_5;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            RekaColorSwatch: RekaColorSwatch,
            swatchClass: swatchClass,
            colorCss: colorCss,
        };
    },
    __typeProps: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
