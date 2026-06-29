import { ref } from 'vue';
import { CalendarYearPicker } from 'vba-heroui-vue';
import { today, getLocalTimeZone } from '@internationalized/date';
export const meta = { title: 'Calendar Year Picker', category: 'Date & Time' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const value = ref(today(getLocalTimeZone()));
    const open = ref(true);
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
    const __VLS_0 = {}.CalendarYearPicker;
    /** @type {[typeof __VLS_components.CalendarYearPicker, typeof __VLS_components.CalendarYearPicker, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        modelValue: (__VLS_ctx.value),
        open: (__VLS_ctx.open),
    }));
    const __VLS_2 = __VLS_1({
        modelValue: (__VLS_ctx.value),
        open: (__VLS_ctx.open),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    {
        const { default: __VLS_thisSlot } = __VLS_3.slots;
        const [{ grid }] = __VLS_getSlotParams(__VLS_thisSlot);
        const __VLS_4 = ((__VLS_ctx.CalendarYearPicker.Trigger), (__VLS_ctx.CalendarYearPicker.Trigger));
        // @ts-ignore
        const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
            ...{ 'onToggle': {} },
            open: (__VLS_ctx.open),
        }));
        const __VLS_6 = __VLS_5({
            ...{ 'onToggle': {} },
            open: (__VLS_ctx.open),
        }, ...__VLS_functionalComponentArgsRest(__VLS_5));
        let __VLS_8;
        let __VLS_9;
        let __VLS_10;
        const __VLS_11 = {
            onToggle: (...[$event]) => {
                __VLS_ctx.open = !__VLS_ctx.open;
            }
        };
        __VLS_7.slots.default;
        const __VLS_12 = ((__VLS_ctx.CalendarYearPicker.TriggerHeading), (__VLS_ctx.CalendarYearPicker.TriggerHeading));
        // @ts-ignore
        const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({}));
        const __VLS_14 = __VLS_13({}, ...__VLS_functionalComponentArgsRest(__VLS_13));
        __VLS_15.slots.default;
        (__VLS_ctx.value?.year ?? 'Pick a year');
        var __VLS_15;
        const __VLS_16 = ((__VLS_ctx.CalendarYearPicker.TriggerIndicator));
        // @ts-ignore
        const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({}));
        const __VLS_18 = __VLS_17({}, ...__VLS_functionalComponentArgsRest(__VLS_17));
        var __VLS_7;
        if (__VLS_ctx.open) {
            const __VLS_20 = ((__VLS_ctx.CalendarYearPicker.Grid), (__VLS_ctx.CalendarYearPicker.Grid));
            // @ts-ignore
            const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({}));
            const __VLS_22 = __VLS_21({}, ...__VLS_functionalComponentArgsRest(__VLS_21));
            __VLS_23.slots.default;
            const __VLS_24 = ((__VLS_ctx.CalendarYearPicker.GridBody), (__VLS_ctx.CalendarYearPicker.GridBody));
            // @ts-ignore
            const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({}));
            const __VLS_26 = __VLS_25({}, ...__VLS_functionalComponentArgsRest(__VLS_25));
            __VLS_27.slots.default;
            for (const [yearRow, i] of __VLS_getVForSourceType((grid.rows))) {
                const __VLS_28 = ((__VLS_ctx.CalendarYearPicker.GridRow), (__VLS_ctx.CalendarYearPicker.GridRow));
                // @ts-ignore
                const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
                    key: (i),
                }));
                const __VLS_30 = __VLS_29({
                    key: (i),
                }, ...__VLS_functionalComponentArgsRest(__VLS_29));
                __VLS_31.slots.default;
                for (const [yearDate] of __VLS_getVForSourceType((yearRow))) {
                    const __VLS_32 = ((__VLS_ctx.CalendarYearPicker.Cell), (__VLS_ctx.CalendarYearPicker.Cell));
                    // @ts-ignore
                    const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
                        key: (yearDate.toString()),
                        date: (yearDate),
                    }));
                    const __VLS_34 = __VLS_33({
                        key: (yearDate.toString()),
                        date: (yearDate),
                    }, ...__VLS_functionalComponentArgsRest(__VLS_33));
                    __VLS_35.slots.default;
                    const __VLS_36 = ((__VLS_ctx.CalendarYearPicker.CellTrigger), (__VLS_ctx.CalendarYearPicker.CellTrigger));
                    // @ts-ignore
                    const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
                        year: (yearDate),
                    }));
                    const __VLS_38 = __VLS_37({
                        year: (yearDate),
                    }, ...__VLS_functionalComponentArgsRest(__VLS_37));
                    {
                        const { default: __VLS_thisSlot } = __VLS_39.slots;
                        const [{ yearValue }] = __VLS_getSlotParams(__VLS_thisSlot);
                        (yearValue);
                        __VLS_39.slots['' /* empty slot name completion */];
                    }
                    var __VLS_39;
                    var __VLS_35;
                }
                var __VLS_31;
            }
            var __VLS_27;
            var __VLS_23;
        }
        __VLS_3.slots['' /* empty slot name completion */];
    }
    var __VLS_3;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    (__VLS_ctx.value?.year ?? '—');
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
                CalendarYearPicker: CalendarYearPicker,
                value: value,
                open: open,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
