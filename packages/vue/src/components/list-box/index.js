import ListBox from './ListBox.vue';
import ListBoxItem from './ListBoxItem.vue';
import ListBoxSection from './ListBoxSection.vue';
const CompoundListBox = Object.assign(ListBox, {
    Item: ListBoxItem,
    Section: ListBoxSection,
});
export { CompoundListBox as ListBox, ListBoxItem, ListBoxSection };
