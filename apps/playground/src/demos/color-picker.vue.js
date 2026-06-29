import { ref } from 'vue';
import { ColorPicker, ColorSwatch, ColorArea, ColorSlider, ColorField } from 'vba-heroui-vue';
import { parseColor } from 'reka-ui';
export const meta = { title: 'Color Picker', category: 'Color' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const color = ref(parseColor('hsb(219, 58%, 93%)'));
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
    const __VLS_0 = {}.ColorPicker;
    /** @type {[typeof __VLS_components.ColorPicker, typeof __VLS_components.ColorPicker, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({}));
    const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_3.slots.default;
    const __VLS_4 = ((__VLS_ctx.ColorPicker.Trigger), (__VLS_ctx.ColorPicker.Trigger));
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({}));
    const __VLS_6 = __VLS_5({}, ...__VLS_functionalComponentArgsRest(__VLS_5));
    __VLS_7.slots.default;
    const __VLS_8 = {}.ColorSwatch;
    /** @type {[typeof __VLS_components.ColorSwatch, ]} */ ;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        color: (__VLS_ctx.color),
        label: "Pick a color",
    }));
    const __VLS_10 = __VLS_9({
        color: (__VLS_ctx.color),
        label: "Pick a color",
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    var __VLS_7;
    const __VLS_12 = ((__VLS_ctx.ColorPicker.Popover), (__VLS_ctx.ColorPicker.Popover));
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({}));
    const __VLS_14 = __VLS_13({}, ...__VLS_functionalComponentArgsRest(__VLS_13));
    __VLS_15.slots.default;
    const __VLS_16 = {}.ColorArea;
    /** @type {[typeof __VLS_components.ColorArea, typeof __VLS_components.ColorArea, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        modelValue: (__VLS_ctx.color),
        xChannel: "saturation",
        yChannel: "brightness",
    }));
    const __VLS_18 = __VLS_17({
        modelValue: (__VLS_ctx.color),
        xChannel: "saturation",
        yChannel: "brightness",
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    __VLS_19.slots.default;
    const __VLS_20 = ((__VLS_ctx.ColorArea.Thumb));
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({}));
    const __VLS_22 = __VLS_21({}, ...__VLS_functionalComponentArgsRest(__VLS_21));
    var __VLS_19;
    const __VLS_24 = {}.ColorSlider;
    /** @type {[typeof __VLS_components.ColorSlider, typeof __VLS_components.ColorSlider, ]} */ ;
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
        modelValue: (__VLS_ctx.color),
        channel: "hue",
    }));
    const __VLS_26 = __VLS_25({
        modelValue: (__VLS_ctx.color),
        channel: "hue",
    }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    __VLS_27.slots.default;
    const __VLS_28 = ((__VLS_ctx.ColorSlider.Track), (__VLS_ctx.ColorSlider.Track));
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({}));
    const __VLS_30 = __VLS_29({}, ...__VLS_functionalComponentArgsRest(__VLS_29));
    __VLS_31.slots.default;
    const __VLS_32 = ((__VLS_ctx.ColorSlider.Thumb));
    // @ts-ignore
    const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({}));
    const __VLS_34 = __VLS_33({}, ...__VLS_functionalComponentArgsRest(__VLS_33));
    var __VLS_31;
    var __VLS_27;
    const __VLS_36 = {}.ColorField;
    /** @type {[typeof __VLS_components.ColorField, typeof __VLS_components.ColorField, ]} */ ;
    // @ts-ignore
    const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
        modelValue: (__VLS_ctx.color),
    }));
    const __VLS_38 = __VLS_37({
        modelValue: (__VLS_ctx.color),
    }, ...__VLS_functionalComponentArgsRest(__VLS_37));
    __VLS_39.slots.default;
    const __VLS_40 = ((__VLS_ctx.ColorField.Group), (__VLS_ctx.ColorField.Group));
    // @ts-ignore
    const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({}));
    const __VLS_42 = __VLS_41({}, ...__VLS_functionalComponentArgsRest(__VLS_41));
    __VLS_43.slots.default;
    const __VLS_44 = ((__VLS_ctx.ColorField.Prefix), (__VLS_ctx.ColorField.Prefix));
    // @ts-ignore
    const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({}));
    const __VLS_46 = __VLS_45({}, ...__VLS_functionalComponentArgsRest(__VLS_45));
    __VLS_47.slots.default;
    var __VLS_47;
    const __VLS_48 = ((__VLS_ctx.ColorField.Input));
    // @ts-ignore
    const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({}));
    const __VLS_50 = __VLS_49({}, ...__VLS_functionalComponentArgsRest(__VLS_49));
    var __VLS_43;
    var __VLS_39;
    var __VLS_15;
    var __VLS_3;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    (__VLS_ctx.color?.toString('hex'));
    /** @type {__VLS_StyleScopedClasses['space-y-8']} */ ;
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
                ColorPicker: ColorPicker,
                ColorSwatch: ColorSwatch,
                ColorArea: ColorArea,
                ColorSlider: ColorSlider,
                ColorField: ColorField,
                color: color,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
