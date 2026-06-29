import { Table } from 'vba-heroui-vue';
export const meta = { title: 'Table', category: 'Data Display' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const rows = [
        { id: 'INV-1001', customer: 'Acme Corp', status: 'Paid', amount: '$1,200.00' },
        { id: 'INV-1002', customer: 'Globex Inc', status: 'Pending', amount: '$840.50' },
        { id: 'INV-1003', customer: 'Initech', status: 'Overdue', amount: '$3,410.00' },
        { id: 'INV-1004', customer: 'Umbrella LLC', status: 'Paid', amount: '$560.00' },
        { id: 'INV-1005', customer: 'Stark Industries', status: 'Pending', amount: '$9,999.99' },
    ];
    const variants = ['primary', 'secondary'];
    debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
    const __VLS_ctx = {};
    let __VLS_components;
    let __VLS_directives;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "space-y-8" },
    });
    for (const [v] of __VLS_getVForSourceType((__VLS_ctx.variants))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({
            key: (v),
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
            ...{ class: "mb-3 text-sm font-medium text-muted" },
        });
        (v);
        const __VLS_0 = {}.Table;
        /** @type {[typeof __VLS_components.Table, typeof __VLS_components.Table, ]} */ ;
        // @ts-ignore
        const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
            variant: (v),
        }));
        const __VLS_2 = __VLS_1({
            variant: (v),
        }, ...__VLS_functionalComponentArgsRest(__VLS_1));
        __VLS_3.slots.default;
        const __VLS_4 = ((__VLS_ctx.Table.Header), (__VLS_ctx.Table.Header));
        // @ts-ignore
        const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({}));
        const __VLS_6 = __VLS_5({}, ...__VLS_functionalComponentArgsRest(__VLS_5));
        __VLS_7.slots.default;
        const __VLS_8 = ((__VLS_ctx.Table.Row), (__VLS_ctx.Table.Row));
        // @ts-ignore
        const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({}));
        const __VLS_10 = __VLS_9({}, ...__VLS_functionalComponentArgsRest(__VLS_9));
        __VLS_11.slots.default;
        const __VLS_12 = ((__VLS_ctx.Table.Head), (__VLS_ctx.Table.Head));
        // @ts-ignore
        const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({}));
        const __VLS_14 = __VLS_13({}, ...__VLS_functionalComponentArgsRest(__VLS_13));
        __VLS_15.slots.default;
        var __VLS_15;
        const __VLS_16 = ((__VLS_ctx.Table.Head), (__VLS_ctx.Table.Head));
        // @ts-ignore
        const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({}));
        const __VLS_18 = __VLS_17({}, ...__VLS_functionalComponentArgsRest(__VLS_17));
        __VLS_19.slots.default;
        var __VLS_19;
        const __VLS_20 = ((__VLS_ctx.Table.Head), (__VLS_ctx.Table.Head));
        // @ts-ignore
        const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({}));
        const __VLS_22 = __VLS_21({}, ...__VLS_functionalComponentArgsRest(__VLS_21));
        __VLS_23.slots.default;
        var __VLS_23;
        const __VLS_24 = ((__VLS_ctx.Table.Head), (__VLS_ctx.Table.Head));
        // @ts-ignore
        const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({}));
        const __VLS_26 = __VLS_25({}, ...__VLS_functionalComponentArgsRest(__VLS_25));
        __VLS_27.slots.default;
        var __VLS_27;
        var __VLS_11;
        var __VLS_7;
        const __VLS_28 = ((__VLS_ctx.Table.Body), (__VLS_ctx.Table.Body));
        // @ts-ignore
        const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({}));
        const __VLS_30 = __VLS_29({}, ...__VLS_functionalComponentArgsRest(__VLS_29));
        __VLS_31.slots.default;
        for (const [row] of __VLS_getVForSourceType((__VLS_ctx.rows))) {
            const __VLS_32 = ((__VLS_ctx.Table.Row), (__VLS_ctx.Table.Row));
            // @ts-ignore
            const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
                key: (row.id),
            }));
            const __VLS_34 = __VLS_33({
                key: (row.id),
            }, ...__VLS_functionalComponentArgsRest(__VLS_33));
            __VLS_35.slots.default;
            const __VLS_36 = ((__VLS_ctx.Table.Cell), (__VLS_ctx.Table.Cell));
            // @ts-ignore
            const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({}));
            const __VLS_38 = __VLS_37({}, ...__VLS_functionalComponentArgsRest(__VLS_37));
            __VLS_39.slots.default;
            (row.id);
            var __VLS_39;
            const __VLS_40 = ((__VLS_ctx.Table.Cell), (__VLS_ctx.Table.Cell));
            // @ts-ignore
            const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({}));
            const __VLS_42 = __VLS_41({}, ...__VLS_functionalComponentArgsRest(__VLS_41));
            __VLS_43.slots.default;
            (row.customer);
            var __VLS_43;
            const __VLS_44 = ((__VLS_ctx.Table.Cell), (__VLS_ctx.Table.Cell));
            // @ts-ignore
            const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({}));
            const __VLS_46 = __VLS_45({}, ...__VLS_functionalComponentArgsRest(__VLS_45));
            __VLS_47.slots.default;
            (row.status);
            var __VLS_47;
            const __VLS_48 = ((__VLS_ctx.Table.Cell), (__VLS_ctx.Table.Cell));
            // @ts-ignore
            const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({}));
            const __VLS_50 = __VLS_49({}, ...__VLS_functionalComponentArgsRest(__VLS_49));
            __VLS_51.slots.default;
            (row.amount);
            var __VLS_51;
            var __VLS_35;
        }
        var __VLS_31;
        var __VLS_3;
    }
    /** @type {__VLS_StyleScopedClasses['space-y-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    var __VLS_dollars;
    const __VLS_self = (await import('vue')).defineComponent({
        setup() {
            return {
                Table: Table,
                rows: rows,
                variants: variants,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
