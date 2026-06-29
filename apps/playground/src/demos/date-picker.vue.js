import { ref } from 'vue';
import { DatePicker } from 'vba-heroui-vue';
import { today, getLocalTimeZone } from '@internationalized/date';
export const meta = { title: 'Date Picker', category: 'Date & Time' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const value = ref(today(getLocalTimeZone()));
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
    const __VLS_0 = {}.DatePicker;
    /** @type {[typeof __VLS_components.DatePicker, typeof __VLS_components.DatePicker, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        modelValue: (__VLS_ctx.value),
    }));
    const __VLS_2 = __VLS_1({
        modelValue: (__VLS_ctx.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_3.slots.default;
    const __VLS_4 = ((__VLS_ctx.DatePicker.Field), (__VLS_ctx.DatePicker.Field));
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({}));
    const __VLS_6 = __VLS_5({}, ...__VLS_functionalComponentArgsRest(__VLS_5));
    {
        const { default: __VLS_thisSlot } = __VLS_7.slots;
        const [{ segments }] = __VLS_getSlotParams(__VLS_thisSlot);
        for (const [segment] of __VLS_getVForSourceType((segments))) {
            const __VLS_8 = ((__VLS_ctx.DatePicker.Input), (__VLS_ctx.DatePicker.Input));
            // @ts-ignore
            const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
                key: (segment.part),
                part: (segment.part),
            }));
            const __VLS_10 = __VLS_9({
                key: (segment.part),
                part: (segment.part),
            }, ...__VLS_functionalComponentArgsRest(__VLS_9));
            __VLS_11.slots.default;
            (segment.value);
            var __VLS_11;
        }
        const __VLS_12 = ((__VLS_ctx.DatePicker.Trigger));
        // @ts-ignore
        const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({}));
        const __VLS_14 = __VLS_13({}, ...__VLS_functionalComponentArgsRest(__VLS_13));
        __VLS_7.slots['' /* empty slot name completion */];
    }
    var __VLS_7;
    const __VLS_16 = ((__VLS_ctx.DatePicker.Content), (__VLS_ctx.DatePicker.Content));
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({}));
    const __VLS_18 = __VLS_17({}, ...__VLS_functionalComponentArgsRest(__VLS_17));
    __VLS_19.slots.default;
    const __VLS_20 = ((__VLS_ctx.DatePicker.Calendar), (__VLS_ctx.DatePicker.Calendar));
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({}));
    const __VLS_22 = __VLS_21({}, ...__VLS_functionalComponentArgsRest(__VLS_21));
    {
        const { default: __VLS_thisSlot } = __VLS_23.slots;
        const [{ weekDays, grid }] = __VLS_getSlotParams(__VLS_thisSlot);
        const __VLS_24 = ((__VLS_ctx.DatePicker.Header), (__VLS_ctx.DatePicker.Header));
        // @ts-ignore
        const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({}));
        const __VLS_26 = __VLS_25({}, ...__VLS_functionalComponentArgsRest(__VLS_25));
        __VLS_27.slots.default;
        const __VLS_28 = ((__VLS_ctx.DatePicker.Prev));
        // @ts-ignore
        const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({}));
        const __VLS_30 = __VLS_29({}, ...__VLS_functionalComponentArgsRest(__VLS_29));
        const __VLS_32 = ((__VLS_ctx.DatePicker.Heading));
        // @ts-ignore
        const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({}));
        const __VLS_34 = __VLS_33({}, ...__VLS_functionalComponentArgsRest(__VLS_33));
        const __VLS_36 = ((__VLS_ctx.DatePicker.Next));
        // @ts-ignore
        const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({}));
        const __VLS_38 = __VLS_37({}, ...__VLS_functionalComponentArgsRest(__VLS_37));
        var __VLS_27;
        for (const [month] of __VLS_getVForSourceType((grid))) {
            const __VLS_40 = ((__VLS_ctx.DatePicker.Grid), (__VLS_ctx.DatePicker.Grid));
            // @ts-ignore
            const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
                key: (month.value.toString()),
            }));
            const __VLS_42 = __VLS_41({
                key: (month.value.toString()),
            }, ...__VLS_functionalComponentArgsRest(__VLS_41));
            __VLS_43.slots.default;
            const __VLS_44 = ((__VLS_ctx.DatePicker.GridHead), (__VLS_ctx.DatePicker.GridHead));
            // @ts-ignore
            const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({}));
            const __VLS_46 = __VLS_45({}, ...__VLS_functionalComponentArgsRest(__VLS_45));
            __VLS_47.slots.default;
            const __VLS_48 = ((__VLS_ctx.DatePicker.GridRow), (__VLS_ctx.DatePicker.GridRow));
            // @ts-ignore
            const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({}));
            const __VLS_50 = __VLS_49({}, ...__VLS_functionalComponentArgsRest(__VLS_49));
            __VLS_51.slots.default;
            for (const [day] of __VLS_getVForSourceType((weekDays))) {
                const __VLS_52 = ((__VLS_ctx.DatePicker.HeadCell), (__VLS_ctx.DatePicker.HeadCell));
                // @ts-ignore
                const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
                    key: (day),
                }));
                const __VLS_54 = __VLS_53({
                    key: (day),
                }, ...__VLS_functionalComponentArgsRest(__VLS_53));
                __VLS_55.slots.default;
                (day);
                var __VLS_55;
            }
            var __VLS_51;
            var __VLS_47;
            const __VLS_56 = ((__VLS_ctx.DatePicker.GridBody), (__VLS_ctx.DatePicker.GridBody));
            // @ts-ignore
            const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({}));
            const __VLS_58 = __VLS_57({}, ...__VLS_functionalComponentArgsRest(__VLS_57));
            __VLS_59.slots.default;
            for (const [weekDates, i] of __VLS_getVForSourceType((month.rows))) {
                const __VLS_60 = ((__VLS_ctx.DatePicker.GridRow), (__VLS_ctx.DatePicker.GridRow));
                // @ts-ignore
                const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
                    key: (`${month.value}-${i}`),
                }));
                const __VLS_62 = __VLS_61({
                    key: (`${month.value}-${i}`),
                }, ...__VLS_functionalComponentArgsRest(__VLS_61));
                __VLS_63.slots.default;
                for (const [weekDate] of __VLS_getVForSourceType((weekDates))) {
                    const __VLS_64 = ((__VLS_ctx.DatePicker.Cell), (__VLS_ctx.DatePicker.Cell));
                    // @ts-ignore
                    const __VLS_65 = __VLS_asFunctionalComponent(__VLS_64, new __VLS_64({
                        key: (weekDate.toString()),
                        date: (weekDate),
                    }));
                    const __VLS_66 = __VLS_65({
                        key: (weekDate.toString()),
                        date: (weekDate),
                    }, ...__VLS_functionalComponentArgsRest(__VLS_65));
                    __VLS_67.slots.default;
                    const __VLS_68 = ((__VLS_ctx.DatePicker.CellTrigger));
                    // @ts-ignore
                    const __VLS_69 = __VLS_asFunctionalComponent(__VLS_68, new __VLS_68({
                        day: (weekDate),
                        month: (month.value),
                    }));
                    const __VLS_70 = __VLS_69({
                        day: (weekDate),
                        month: (month.value),
                    }, ...__VLS_functionalComponentArgsRest(__VLS_69));
                    var __VLS_67;
                }
                var __VLS_63;
            }
            var __VLS_59;
            var __VLS_43;
        }
        __VLS_23.slots['' /* empty slot name completion */];
    }
    var __VLS_23;
    var __VLS_19;
    var __VLS_3;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    (__VLS_ctx.value?.toString() ?? '—');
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
                DatePicker: DatePicker,
                value: value,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
