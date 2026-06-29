import ComboBox from './ComboBox.vue';
import ComboBoxInputGroup from './ComboBoxInputGroup.vue';
import ComboBoxPopover from './ComboBoxPopover.vue';
import ComboBoxItem from './ComboBoxItem.vue';
import { ComboboxGroup, ComboboxLabel, ComboboxSeparator, ComboboxEmpty } from 'reka-ui';
const CompoundComboBox = Object.assign(ComboBox, {
    InputGroup: ComboBoxInputGroup,
    Popover: ComboBoxPopover,
    Item: ComboBoxItem,
    Group: ComboboxGroup,
    Label: ComboboxLabel,
    Separator: ComboboxSeparator,
    Empty: ComboboxEmpty,
});
export { CompoundComboBox as ComboBox, ComboBoxInputGroup, ComboBoxPopover, ComboBoxItem, ComboboxGroup as ComboBoxGroup, ComboboxLabel as ComboBoxLabel, ComboboxSeparator as ComboBoxSeparator, ComboboxEmpty as ComboBoxEmpty, };
