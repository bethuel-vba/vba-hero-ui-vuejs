import Dropdown from './Dropdown.vue';
import { defineComponent, h } from 'vue';
import { DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel } from 'reka-ui';
const DropdownItem = defineComponent({
    name: 'DropdownItem',
    props: { danger: Boolean, disabled: Boolean },
    setup(props, { slots, attrs }) {
        return () => h(DropdownMenuItem, { class: ['menu-item', props.danger ? 'menu-item--danger' : ''].filter(Boolean).join(' '), 'data-slot': 'menu-item', disabled: props.disabled, ...attrs }, () => slots.default?.());
    },
});
const DropdownSeparator = defineComponent({ name: 'DropdownSeparator', setup(_, { attrs }) { return () => h(DropdownMenuSeparator, { class: 'menu__separator', 'data-slot': 'separator', ...attrs }); } });
const DropdownLabel = defineComponent({ name: 'DropdownLabel', setup(_, { slots, attrs }) { return () => h(DropdownMenuLabel, { class: 'menu__section-label', 'data-slot': 'section-label', ...attrs }, () => slots.default?.()); } });
const CompoundDropdown = Object.assign(Dropdown, { Item: DropdownItem, Separator: DropdownSeparator, Label: DropdownLabel });
export { CompoundDropdown as Dropdown, DropdownItem, DropdownSeparator, DropdownLabel };
