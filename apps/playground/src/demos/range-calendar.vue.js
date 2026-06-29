import { ref } from 'vue';
import { RangeCalendar } from 'vba-heroui-vue';
import { today, getLocalTimeZone } from '@internationalized/date';
export const meta = { title: 'Range Calendar', category: 'Date & Time' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const tz = getLocalTimeZone();
    const value = ref({ start: today(tz), end: today(tz).add({ days: 5 }) });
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
    const __VLS_0 = {}.RangeCalendar;
    /** @type {[typeof __VLS_components.RangeCalendar, typeof __VLS_components.RangeCalendar, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        modelValue: (__VLS_ctx.value),
    }));
    const __VLS_2 = __VLS_1({
        modelValue: (__VLS_ctx.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    {
        const { default: __VLS_thisSlot } = __VLS_3.slots;
        const [{ weekDays, grid }] = __VLS_getSlotParams(__VLS_thisSlot);
        const __VLS_4 = ((__VLS_ctx.RangeCalendar.Header), (__VLS_ctx.RangeCalendar.Header));
        // @ts-ignore
        const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({}));
        const __VLS_6 = __VLS_5({}, ...__VLS_functionalComponentArgsRest(__VLS_5));
        __VLS_7.slots.default;
        const __VLS_8 = ((__VLS_ctx.RangeCalendar.Prev));
        // @ts-ignore
        const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({}));
        const __VLS_10 = __VLS_9({}, ...__VLS_functionalComponentArgsRest(__VLS_9));
        const __VLS_12 = ((__VLS_ctx.RangeCalendar.Heading));
        // @ts-ignore
        const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({}));
        const __VLS_14 = __VLS_13({}, ...__VLS_functionalComponentArgsRest(__VLS_13));
        const __VLS_16 = ((__VLS_ctx.RangeCalendar.Next));
        // @ts-ignore
        const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({}));
        const __VLS_18 = __VLS_17({}, ...__VLS_functionalComponentArgsRest(__VLS_17));
        var __VLS_7;
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ style: {} },
        });
        for (const [month] of __VLS_getVForSourceType((grid))) {
            const __VLS_20 = ((__VLS_ctx.RangeCalendar.Grid), (__VLS_ctx.RangeCalendar.Grid));
            // @ts-ignore
            const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
                key: (month.value.toString()),
            }));
            const __VLS_22 = __VLS_21({
                key: (month.value.toString()),
            }, ...__VLS_functionalComponentArgsRest(__VLS_21));
            __VLS_23.slots.default;
            const __VLS_24 = ((__VLS_ctx.RangeCalendar.GridHead), (__VLS_ctx.RangeCalendar.GridHead));
            // @ts-ignore
            const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({}));
            const __VLS_26 = __VLS_25({}, ...__VLS_functionalComponentArgsRest(__VLS_25));
            __VLS_27.slots.default;
            const __VLS_28 = ((__VLS_ctx.RangeCalendar.GridRow), (__VLS_ctx.RangeCalendar.GridRow));
            // @ts-ignore
            const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({}));
            const __VLS_30 = __VLS_29({}, ...__VLS_functionalComponentArgsRest(__VLS_29));
            __VLS_31.slots.default;
            for (const [day] of __VLS_getVForSourceType((weekDays))) {
                const __VLS_32 = ((__VLS_ctx.RangeCalendar.HeadCell), (__VLS_ctx.RangeCalendar.HeadCell));
                // @ts-ignore
                const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
                    key: (day),
                }));
                const __VLS_34 = __VLS_33({
                    key: (day),
                }, ...__VLS_functionalComponentArgsRest(__VLS_33));
                __VLS_35.slots.default;
                (day);
                var __VLS_35;
            }
            var __VLS_31;
            var __VLS_27;
            const __VLS_36 = ((__VLS_ctx.RangeCalendar.GridBody), (__VLS_ctx.RangeCalendar.GridBody));
            // @ts-ignore
            const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({}));
            const __VLS_38 = __VLS_37({}, ...__VLS_functionalComponentArgsRest(__VLS_37));
            __VLS_39.slots.default;
            for (const [weekDates, i] of __VLS_getVForSourceType((month.rows))) {
                const __VLS_40 = ((__VLS_ctx.RangeCalendar.GridRow), (__VLS_ctx.RangeCalendar.GridRow));
                // @ts-ignore
                const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
                    key: (`${month.value}-${i}`),
                }));
                const __VLS_42 = __VLS_41({
                    key: (`${month.value}-${i}`),
                }, ...__VLS_functionalComponentArgsRest(__VLS_41));
                __VLS_43.slots.default;
                for (const [weekDate] of __VLS_getVForSourceType((weekDates))) {
                    const __VLS_44 = ((__VLS_ctx.RangeCalendar.Cell), (__VLS_ctx.RangeCalendar.Cell));
                    // @ts-ignore
                    const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
                        key: (weekDate.toString()),
                        date: (weekDate),
                    }));
                    const __VLS_46 = __VLS_45({
                        key: (weekDate.toString()),
                        date: (weekDate),
                    }, ...__VLS_functionalComponentArgsRest(__VLS_45));
                    __VLS_47.slots.default;
                    const __VLS_48 = ((__VLS_ctx.RangeCalendar.CellTrigger));
                    // @ts-ignore
                    const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
                        day: (weekDate),
                        month: (month.value),
                    }));
                    const __VLS_50 = __VLS_49({
                        day: (weekDate),
                        month: (month.value),
                    }, ...__VLS_functionalComponentArgsRest(__VLS_49));
                    var __VLS_47;
                }
                var __VLS_43;
            }
            var __VLS_39;
            var __VLS_23;
        }
        __VLS_3.slots['' /* empty slot name completion */];
    }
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
                RangeCalendar: RangeCalendar,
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
