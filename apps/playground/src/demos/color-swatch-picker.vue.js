import { ref } from 'vue';
import { ColorSwatchPicker } from 'vba-heroui-vue';
export const meta = { title: 'Color Swatch Picker', category: 'Color' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const colors = ['#ef4444', '#22c55e', '#3b82f6', '#eab308', '#a855f7', '#ec4899'];
    const selected = ref('#3b82f6');
    const multi = ref(['#22c55e']);
    debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
    const __VLS_ctx = {};
    let __VLS_components;
    let __VLS_directives;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "space-y-8" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_0 = {}.ColorSwatchPicker;
    /** @type {[typeof __VLS_components.ColorSwatchPicker, typeof __VLS_components.ColorSwatchPicker, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        modelValue: (__VLS_ctx.selected),
    }));
    const __VLS_2 = __VLS_1({
        modelValue: (__VLS_ctx.selected),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_3.slots.default;
    for (const [c] of __VLS_getVForSourceType((__VLS_ctx.colors))) {
        const __VLS_4 = ((__VLS_ctx.ColorSwatchPicker.Item), (__VLS_ctx.ColorSwatchPicker.Item));
        // @ts-ignore
        const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
            key: (c),
            value: (c),
        }));
        const __VLS_6 = __VLS_5({
            key: (c),
            value: (c),
        }, ...__VLS_functionalComponentArgsRest(__VLS_5));
        __VLS_7.slots.default;
        const __VLS_8 = ((__VLS_ctx.ColorSwatchPicker.Swatch));
        // @ts-ignore
        const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({}));
        const __VLS_10 = __VLS_9({}, ...__VLS_functionalComponentArgsRest(__VLS_9));
        const __VLS_12 = ((__VLS_ctx.ColorSwatchPicker.Indicator));
        // @ts-ignore
        const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({}));
        const __VLS_14 = __VLS_13({}, ...__VLS_functionalComponentArgsRest(__VLS_13));
        var __VLS_7;
    }
    var __VLS_3;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_16 = {}.ColorSwatchPicker;
    /** @type {[typeof __VLS_components.ColorSwatchPicker, typeof __VLS_components.ColorSwatchPicker, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        modelValue: (__VLS_ctx.multi),
        multiple: true,
        layout: "stack",
        variant: "square",
    }));
    const __VLS_18 = __VLS_17({
        modelValue: (__VLS_ctx.multi),
        multiple: true,
        layout: "stack",
        variant: "square",
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    __VLS_19.slots.default;
    for (const [c] of __VLS_getVForSourceType((__VLS_ctx.colors))) {
        const __VLS_20 = ((__VLS_ctx.ColorSwatchPicker.Item), (__VLS_ctx.ColorSwatchPicker.Item));
        // @ts-ignore
        const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
            key: (c),
            value: (c),
        }));
        const __VLS_22 = __VLS_21({
            key: (c),
            value: (c),
        }, ...__VLS_functionalComponentArgsRest(__VLS_21));
        __VLS_23.slots.default;
        const __VLS_24 = ((__VLS_ctx.ColorSwatchPicker.Swatch));
        // @ts-ignore
        const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({}));
        const __VLS_26 = __VLS_25({}, ...__VLS_functionalComponentArgsRest(__VLS_25));
        const __VLS_28 = ((__VLS_ctx.ColorSwatchPicker.Indicator));
        // @ts-ignore
        const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({}));
        const __VLS_30 = __VLS_29({}, ...__VLS_functionalComponentArgsRest(__VLS_29));
        var __VLS_23;
    }
    var __VLS_19;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    (__VLS_ctx.selected);
    (__VLS_ctx.multi.join(', '));
    /** @type {__VLS_StyleScopedClasses['space-y-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    var __VLS_dollars;
    const __VLS_self = (await import('vue')).defineComponent({
        setup() {
            return {
                ColorSwatchPicker: ColorSwatchPicker,
                colors: colors,
                selected: selected,
                multi: multi,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
