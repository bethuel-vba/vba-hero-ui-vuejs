import Tabs from './Tabs.vue';
import { TabsList, TabsTrigger, TabsContent, TabsIndicator, injectTabsRootContext } from 'reka-ui';
import { computed, defineComponent, h } from 'vue';
/**
 * TabList renders the React-Aria style structure:
 *   .tabs__list-container > .tabs__list + .tabs__indicator
 * The full HeroUI CSS targets `.tabs--secondary > .tabs__list-container > .tabs__list`
 * so the container wrapper is required for the secondary variant to apply.
 */
const TabList = defineComponent({
    name: 'TabList',
    setup(_, { slots, attrs }) {
        const rootContext = injectTabsRootContext();
        const indicatorStyle = computed(() => rootContext.orientation.value === 'vertical'
            ? {
                translate: '0 var(--reka-tabs-indicator-position)',
                height: 'var(--reka-tabs-indicator-size)',
            }
            : {
                translate: 'var(--reka-tabs-indicator-position) 0',
                width: 'var(--reka-tabs-indicator-size)',
            });
        return () => h('div', { class: 'tabs__list-container', 'data-slot': 'tabs-list-container' }, [
            h(TabsList, { class: 'tabs__list', 'data-slot': 'tabs-list', ...attrs }, () => [
                slots.default?.(),
                // TabsIndicator MUST live inside TabsList — outside it, reka measures the
                // whole list width instead of the active tab.
                h(TabsIndicator, {
                    class: 'tabs__indicator',
                    'data-slot': 'tabs-indicator',
                    style: indicatorStyle.value,
                }),
            ]),
        ]);
    },
});
const Tab = defineComponent({
    name: 'Tab',
    props: { value: { type: String, required: true } },
    setup(props, { slots, attrs }) {
        return () => h(TabsTrigger, { class: 'tabs__tab', 'data-slot': 'tabs-tab', value: props.value, ...attrs }, () => slots.default?.());
    },
});
const TabPanel = defineComponent({
    name: 'TabPanel',
    props: { value: { type: String, required: true } },
    setup(props, { slots, attrs }) {
        return () => h(TabsContent, { class: 'tabs__panel', 'data-slot': 'tabs-panel', value: props.value, ...attrs }, () => slots.default?.());
    },
});
const CompoundTabs = Object.assign(Tabs, { List: TabList, Tab, Panel: TabPanel });
export { CompoundTabs as Tabs, TabList, Tab, TabPanel };
