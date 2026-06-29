import DisclosureGroup from './DisclosureGroup.vue';
import DisclosureGroupItem from './DisclosureGroupItem.vue';
const CompoundDisclosureGroup = Object.assign(DisclosureGroup, {
    Item: DisclosureGroupItem,
});
export { CompoundDisclosureGroup as DisclosureGroup, DisclosureGroupItem };
