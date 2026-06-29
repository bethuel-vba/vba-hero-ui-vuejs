import { ref } from 'vue';
import { DateRangePicker } from 'vba-heroui-vue';
import { today, getLocalTimeZone } from '@internationalized/date';
export const meta = { title: 'Date Range Picker', category: 'Date & Time' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const tz = getLocalTimeZone();
    const value = ref({ start: today(tz), end: today(tz).add({ days: 7 }) });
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
    const __VLS_0 = {}.DateRangePicker;
    /** @type {[typeof __VLS_components.DateRangePicker, typeof __VLS_components.DateRangePicker, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        modelValue: (__VLS_ctx.value),
    }));
    const __VLS_2 = __VLS_1({
        modelValue: (__VLS_ctx.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_3.slots.default;
    const __VLS_4 = ((__VLS_ctx.DateRangePicker.Field), (__VLS_ctx.DateRangePicker.Field));
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({}));
    const __VLS_6 = __VLS_5({}, ...__VLS_functionalComponentArgsRest(__VLS_5));
    {
        const { default: __VLS_thisSlot } = __VLS_7.slots;
        const [{ segments }] = __VLS_getSlotParams(__VLS_thisSlot);
        for (const [segment] of __VLS_getVForSourceType((segments.start))) {
            const __VLS_8 = ((__VLS_ctx.DateRangePicker.Input), (__VLS_ctx.DateRangePicker.Input));
            // @ts-ignore
            const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
                key: (`start-${segment.part}`),
                type: "start",
                part: (segment.part),
            }));
            const __VLS_10 = __VLS_9({
                key: (`start-${segment.part}`),
                type: "start",
                part: (segment.part),
            }, ...__VLS_functionalComponentArgsRest(__VLS_9));
            __VLS_11.slots.default;
            (segment.value);
            var __VLS_11;
        }
        const __VLS_12 = ((__VLS_ctx.DateRangePicker.RangeSeparator));
        // @ts-ignore
        const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({}));
        const __VLS_14 = __VLS_13({}, ...__VLS_functionalComponentArgsRest(__VLS_13));
        for (const [segment] of __VLS_getVForSourceType((segments.end))) {
            const __VLS_16 = ((__VLS_ctx.DateRangePicker.Input), (__VLS_ctx.DateRangePicker.Input));
            // @ts-ignore
            const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
                key: (`end-${segment.part}`),
                type: "end",
                part: (segment.part),
            }));
            const __VLS_18 = __VLS_17({
                key: (`end-${segment.part}`),
                type: "end",
                part: (segment.part),
            }, ...__VLS_functionalComponentArgsRest(__VLS_17));
            __VLS_19.slots.default;
            (segment.value);
            var __VLS_19;
        }
        const __VLS_20 = ((__VLS_ctx.DateRangePicker.Trigger));
        // @ts-ignore
        const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({}));
        const __VLS_22 = __VLS_21({}, ...__VLS_functionalComponentArgsRest(__VLS_21));
        __VLS_7.slots['' /* empty slot name completion */];
    }
    var __VLS_7;
    const __VLS_24 = ((__VLS_ctx.DateRangePicker.Content), (__VLS_ctx.DateRangePicker.Content));
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({}));
    const __VLS_26 = __VLS_25({}, ...__VLS_functionalComponentArgsRest(__VLS_25));
    __VLS_27.slots.default;
    const __VLS_28 = ((__VLS_ctx.DateRangePicker.Calendar), (__VLS_ctx.DateRangePicker.Calendar));
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({}));
    const __VLS_30 = __VLS_29({}, ...__VLS_functionalComponentArgsRest(__VLS_29));
    {
        const { default: __VLS_thisSlot } = __VLS_31.slots;
        const [{ weekDays, grid }] = __VLS_getSlotParams(__VLS_thisSlot);
        const __VLS_32 = ((__VLS_ctx.DateRangePicker.Header), (__VLS_ctx.DateRangePicker.Header));
        // @ts-ignore
        const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({}));
        const __VLS_34 = __VLS_33({}, ...__VLS_functionalComponentArgsRest(__VLS_33));
        __VLS_35.slots.default;
        const __VLS_36 = ((__VLS_ctx.DateRangePicker.Prev));
        // @ts-ignore
        const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({}));
        const __VLS_38 = __VLS_37({}, ...__VLS_functionalComponentArgsRest(__VLS_37));
        const __VLS_40 = ((__VLS_ctx.DateRangePicker.Heading));
        // @ts-ignore
        const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({}));
        const __VLS_42 = __VLS_41({}, ...__VLS_functionalComponentArgsRest(__VLS_41));
        const __VLS_44 = ((__VLS_ctx.DateRangePicker.Next));
        // @ts-ignore
        const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({}));
        const __VLS_46 = __VLS_45({}, ...__VLS_functionalComponentArgsRest(__VLS_45));
        var __VLS_35;
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ style: {} },
        });
        for (const [month] of __VLS_getVForSourceType((grid))) {
            const __VLS_48 = ((__VLS_ctx.DateRangePicker.Grid), (__VLS_ctx.DateRangePicker.Grid));
            // @ts-ignore
            const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
                key: (month.value.toString()),
            }));
            const __VLS_50 = __VLS_49({
                key: (month.value.toString()),
            }, ...__VLS_functionalComponentArgsRest(__VLS_49));
            __VLS_51.slots.default;
            const __VLS_52 = ((__VLS_ctx.DateRangePicker.GridHead), (__VLS_ctx.DateRangePicker.GridHead));
            // @ts-ignore
            const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({}));
            const __VLS_54 = __VLS_53({}, ...__VLS_functionalComponentArgsRest(__VLS_53));
            __VLS_55.slots.default;
            const __VLS_56 = ((__VLS_ctx.DateRangePicker.GridRow), (__VLS_ctx.DateRangePicker.GridRow));
            // @ts-ignore
            const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({}));
            const __VLS_58 = __VLS_57({}, ...__VLS_functionalComponentArgsRest(__VLS_57));
            __VLS_59.slots.default;
            for (const [day] of __VLS_getVForSourceType((weekDays))) {
                const __VLS_60 = ((__VLS_ctx.DateRangePicker.HeadCell), (__VLS_ctx.DateRangePicker.HeadCell));
                // @ts-ignore
                const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
                    key: (day),
                }));
                const __VLS_62 = __VLS_61({
                    key: (day),
                }, ...__VLS_functionalComponentArgsRest(__VLS_61));
                __VLS_63.slots.default;
                (day);
                var __VLS_63;
            }
            var __VLS_59;
            var __VLS_55;
            const __VLS_64 = ((__VLS_ctx.DateRangePicker.GridBody), (__VLS_ctx.DateRangePicker.GridBody));
            // @ts-ignore
            const __VLS_65 = __VLS_asFunctionalComponent(__VLS_64, new __VLS_64({}));
            const __VLS_66 = __VLS_65({}, ...__VLS_functionalComponentArgsRest(__VLS_65));
            __VLS_67.slots.default;
            for (const [weekDates, i] of __VLS_getVForSourceType((month.rows))) {
                const __VLS_68 = ((__VLS_ctx.DateRangePicker.GridRow), (__VLS_ctx.DateRangePicker.GridRow));
                // @ts-ignore
                const __VLS_69 = __VLS_asFunctionalComponent(__VLS_68, new __VLS_68({
                    key: (`${month.value}-${i}`),
                }));
                const __VLS_70 = __VLS_69({
                    key: (`${month.value}-${i}`),
                }, ...__VLS_functionalComponentArgsRest(__VLS_69));
                __VLS_71.slots.default;
                for (const [weekDate] of __VLS_getVForSourceType((weekDates))) {
                    const __VLS_72 = ((__VLS_ctx.DateRangePicker.Cell), (__VLS_ctx.DateRangePicker.Cell));
                    // @ts-ignore
                    const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
                        key: (weekDate.toString()),
                        date: (weekDate),
                    }));
                    const __VLS_74 = __VLS_73({
                        key: (weekDate.toString()),
                        date: (weekDate),
                    }, ...__VLS_functionalComponentArgsRest(__VLS_73));
                    __VLS_75.slots.default;
                    const __VLS_76 = ((__VLS_ctx.DateRangePicker.CellTrigger));
                    // @ts-ignore
                    const __VLS_77 = __VLS_asFunctionalComponent(__VLS_76, new __VLS_76({
                        day: (weekDate),
                        month: (month.value),
                    }));
                    const __VLS_78 = __VLS_77({
                        day: (weekDate),
                        month: (month.value),
                    }, ...__VLS_functionalComponentArgsRest(__VLS_77));
                    var __VLS_75;
                }
                var __VLS_71;
            }
            var __VLS_67;
            var __VLS_51;
        }
        __VLS_31.slots['' /* empty slot name completion */];
    }
    var __VLS_31;
    var __VLS_27;
    var __VLS_3;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    (__VLS_ctx.value?.start?.toString() ?? '—');
    (__VLS_ctx.value?.end?.toString() ?? '—');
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
                DateRangePicker: DateRangePicker,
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
