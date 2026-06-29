import { ref } from 'vue';
import { DateInputGroup, DateField } from 'vba-heroui-vue';
import { today, getLocalTimeZone } from '@internationalized/date';
export const meta = { title: 'Date Input Group', category: 'Date & Time' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const value = ref(today(getLocalTimeZone()));
    const calendarIcon = 'M5 1.75a.75.75 0 0 0-1.5 0V3h-.75A1.75 1.75 0 0 0 1 4.75v8.5C1 14.216 1.784 15 2.75 15h10.5A1.75 1.75 0 0 0 15 13.25v-8.5A1.75 1.75 0 0 0 13.25 3h-.75V1.75a.75.75 0 0 0-1.5 0V3H5V1.75ZM2.5 6h11v7.25a.25.25 0 0 1-.25.25H2.75a.25.25 0 0 1-.25-.25V6Z';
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
    const __VLS_0 = {}.DateInputGroup;
    /** @type {[typeof __VLS_components.DateInputGroup, typeof __VLS_components.DateInputGroup, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({}));
    const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_3.slots.default;
    const __VLS_4 = ((__VLS_ctx.DateInputGroup.Prefix), (__VLS_ctx.DateInputGroup.Prefix));
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({}));
    const __VLS_6 = __VLS_5({}, ...__VLS_functionalComponentArgsRest(__VLS_5));
    __VLS_7.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
        viewBox: "0 0 16 16",
        fill: "currentColor",
        width: "1em",
        height: "1em",
        'aria-hidden': "true",
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
        d: (__VLS_ctx.calendarIcon),
    });
    var __VLS_7;
    const __VLS_8 = ((__VLS_ctx.DateInputGroup.InputContainer), (__VLS_ctx.DateInputGroup.InputContainer));
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({}));
    const __VLS_10 = __VLS_9({}, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_11.slots.default;
    const __VLS_12 = {}.DateField;
    /** @type {[typeof __VLS_components.DateField, typeof __VLS_components.DateField, ]} */ ;
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
        modelValue: (__VLS_ctx.value),
    }));
    const __VLS_14 = __VLS_13({
        modelValue: (__VLS_ctx.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    __VLS_15.slots.default;
    {
        const { default: __VLS_thisSlot } = __VLS_15.slots;
        const [{ segments }] = __VLS_getSlotParams(__VLS_thisSlot);
        for (const [segment] of __VLS_getVForSourceType((segments))) {
            const __VLS_16 = ((__VLS_ctx.DateField.Input), (__VLS_ctx.DateField.Input));
            // @ts-ignore
            const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
                key: (segment.part),
                part: (segment.part),
            }));
            const __VLS_18 = __VLS_17({
                key: (segment.part),
                part: (segment.part),
            }, ...__VLS_functionalComponentArgsRest(__VLS_17));
            __VLS_19.slots.default;
            (segment.value);
            var __VLS_19;
        }
    }
    var __VLS_15;
    var __VLS_11;
    var __VLS_3;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_20 = {}.DateInputGroup;
    /** @type {[typeof __VLS_components.DateInputGroup, typeof __VLS_components.DateInputGroup, ]} */ ;
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
        variant: "secondary",
    }));
    const __VLS_22 = __VLS_21({
        variant: "secondary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    __VLS_23.slots.default;
    const __VLS_24 = ((__VLS_ctx.DateInputGroup.InputContainer), (__VLS_ctx.DateInputGroup.InputContainer));
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({}));
    const __VLS_26 = __VLS_25({}, ...__VLS_functionalComponentArgsRest(__VLS_25));
    __VLS_27.slots.default;
    const __VLS_28 = {}.DateField;
    /** @type {[typeof __VLS_components.DateField, typeof __VLS_components.DateField, ]} */ ;
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
        defaultValue: (__VLS_ctx.value),
    }));
    const __VLS_30 = __VLS_29({
        defaultValue: (__VLS_ctx.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    __VLS_31.slots.default;
    {
        const { default: __VLS_thisSlot } = __VLS_31.slots;
        const [{ segments }] = __VLS_getSlotParams(__VLS_thisSlot);
        for (const [segment] of __VLS_getVForSourceType((segments))) {
            const __VLS_32 = ((__VLS_ctx.DateField.Input), (__VLS_ctx.DateField.Input));
            // @ts-ignore
            const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
                key: (segment.part),
                part: (segment.part),
            }));
            const __VLS_34 = __VLS_33({
                key: (segment.part),
                part: (segment.part),
            }, ...__VLS_functionalComponentArgsRest(__VLS_33));
            __VLS_35.slots.default;
            (segment.value);
            var __VLS_35;
        }
    }
    var __VLS_31;
    var __VLS_27;
    const __VLS_36 = ((__VLS_ctx.DateInputGroup.Suffix), (__VLS_ctx.DateInputGroup.Suffix));
    // @ts-ignore
    const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({}));
    const __VLS_38 = __VLS_37({}, ...__VLS_functionalComponentArgsRest(__VLS_37));
    __VLS_39.slots.default;
    var __VLS_39;
    var __VLS_23;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_40 = {}.DateInputGroup;
    /** @type {[typeof __VLS_components.DateInputGroup, typeof __VLS_components.DateInputGroup, ]} */ ;
    // @ts-ignore
    const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
        invalid: true,
    }));
    const __VLS_42 = __VLS_41({
        invalid: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_41));
    __VLS_43.slots.default;
    const __VLS_44 = ((__VLS_ctx.DateInputGroup.InputContainer), (__VLS_ctx.DateInputGroup.InputContainer));
    // @ts-ignore
    const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({}));
    const __VLS_46 = __VLS_45({}, ...__VLS_functionalComponentArgsRest(__VLS_45));
    __VLS_47.slots.default;
    const __VLS_48 = {}.DateField;
    /** @type {[typeof __VLS_components.DateField, typeof __VLS_components.DateField, ]} */ ;
    // @ts-ignore
    const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
        defaultValue: (__VLS_ctx.value),
    }));
    const __VLS_50 = __VLS_49({
        defaultValue: (__VLS_ctx.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_49));
    __VLS_51.slots.default;
    {
        const { default: __VLS_thisSlot } = __VLS_51.slots;
        const [{ segments }] = __VLS_getSlotParams(__VLS_thisSlot);
        for (const [segment] of __VLS_getVForSourceType((segments))) {
            const __VLS_52 = ((__VLS_ctx.DateField.Input), (__VLS_ctx.DateField.Input));
            // @ts-ignore
            const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
                key: (segment.part),
                part: (segment.part),
            }));
            const __VLS_54 = __VLS_53({
                key: (segment.part),
                part: (segment.part),
            }, ...__VLS_functionalComponentArgsRest(__VLS_53));
            __VLS_55.slots.default;
            (segment.value);
            var __VLS_55;
        }
    }
    var __VLS_51;
    var __VLS_47;
    var __VLS_43;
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
                DateInputGroup: DateInputGroup,
                DateField: DateField,
                value: value,
                calendarIcon: calendarIcon,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
