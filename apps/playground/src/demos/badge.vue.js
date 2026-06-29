import { Badge, BadgeAnchor, Avatar } from 'vba-heroui-vue';
export const meta = { title: 'Badge', category: 'Data Display' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const variants = ['primary', 'secondary', 'soft'];
    const colors = [
        'default',
        'accent',
        'success',
        'warning',
        'danger',
    ];
    const sizes = ['sm', 'md', 'lg'];
    const placements = [
        'top-right',
        'top-left',
        'bottom-right',
        'bottom-left',
    ];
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
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "space-y-3" },
    });
    for (const [variant] of __VLS_getVForSourceType((__VLS_ctx.variants))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            key: (variant),
            ...{ class: "flex flex-wrap items-center gap-3" },
        });
        for (const [color] of __VLS_getVForSourceType((__VLS_ctx.colors))) {
            const __VLS_0 = {}.Badge;
            /** @type {[typeof __VLS_components.Badge, typeof __VLS_components.Badge, ]} */ ;
            // @ts-ignore
            const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
                key: (color),
                variant: (variant),
                color: (color),
            }));
            const __VLS_2 = __VLS_1({
                key: (color),
                variant: (variant),
                color: (color),
            }, ...__VLS_functionalComponentArgsRest(__VLS_1));
            __VLS_3.slots.default;
            (color);
            var __VLS_3;
        }
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "flex flex-wrap items-center gap-3" },
    });
    for (const [size] of __VLS_getVForSourceType((__VLS_ctx.sizes))) {
        const __VLS_4 = {}.Badge;
        /** @type {[typeof __VLS_components.Badge, typeof __VLS_components.Badge, ]} */ ;
        // @ts-ignore
        const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
            key: (size),
            size: (size),
            variant: "primary",
            color: "accent",
        }));
        const __VLS_6 = __VLS_5({
            key: (size),
            size: (size),
            variant: "primary",
            color: "accent",
        }, ...__VLS_functionalComponentArgsRest(__VLS_5));
        __VLS_7.slots.default;
        (size);
        var __VLS_7;
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "flex flex-wrap items-center gap-8" },
    });
    for (const [placement] of __VLS_getVForSourceType((__VLS_ctx.placements))) {
        const __VLS_8 = {}.BadgeAnchor;
        /** @type {[typeof __VLS_components.BadgeAnchor, typeof __VLS_components.BadgeAnchor, ]} */ ;
        // @ts-ignore
        const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
            key: (placement),
        }));
        const __VLS_10 = __VLS_9({
            key: (placement),
        }, ...__VLS_functionalComponentArgsRest(__VLS_9));
        __VLS_11.slots.default;
        const __VLS_12 = {}.Avatar;
        /** @type {[typeof __VLS_components.Avatar, ]} */ ;
        // @ts-ignore
        const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
            fallback: "HU",
        }));
        const __VLS_14 = __VLS_13({
            fallback: "HU",
        }, ...__VLS_functionalComponentArgsRest(__VLS_13));
        const __VLS_16 = {}.Badge;
        /** @type {[typeof __VLS_components.Badge, typeof __VLS_components.Badge, ]} */ ;
        // @ts-ignore
        const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
            placement: (placement),
            variant: "primary",
            color: "danger",
            size: "sm",
        }));
        const __VLS_18 = __VLS_17({
            placement: (placement),
            variant: "primary",
            color: "danger",
            size: "sm",
        }, ...__VLS_functionalComponentArgsRest(__VLS_17));
        __VLS_19.slots.default;
        var __VLS_19;
        var __VLS_11;
    }
    /** @type {__VLS_StyleScopedClasses['space-y-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['space-y-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-wrap']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-wrap']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-wrap']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-8']} */ ;
    var __VLS_dollars;
    const __VLS_self = (await import('vue')).defineComponent({
        setup() {
            return {
                Badge: Badge,
                BadgeAnchor: BadgeAnchor,
                Avatar: Avatar,
                variants: variants,
                colors: colors,
                sizes: sizes,
                placements: placements,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
