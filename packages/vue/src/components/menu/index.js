import Menu from './Menu.vue';
import MenuItem from './MenuItem.vue';
import MenuSection from './MenuSection.vue';
import { defineComponent, h } from 'vue';
const MenuSeparator = defineComponent({
    name: 'MenuSeparator',
    setup(_, { attrs }) {
        return () => h('div', { role: 'separator', class: 'menu__separator', ...attrs });
    },
});
const CompoundMenu = Object.assign(Menu, {
    Item: MenuItem,
    Section: MenuSection,
    Separator: MenuSeparator,
});
export { CompoundMenu as Menu, MenuItem, MenuSection, MenuSeparator };
