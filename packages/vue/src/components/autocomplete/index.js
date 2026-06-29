import Autocomplete from './Autocomplete.vue';
import AutocompleteTrigger from './AutocompleteTrigger.vue';
import AutocompletePopover from './AutocompletePopover.vue';
import AutocompleteItem from './AutocompleteItem.vue';
import { AutocompleteGroup, AutocompleteLabel, AutocompleteSeparator, AutocompleteEmpty } from 'reka-ui';
const CompoundAutocomplete = Object.assign(Autocomplete, {
    Trigger: AutocompleteTrigger,
    Popover: AutocompletePopover,
    Item: AutocompleteItem,
    Group: AutocompleteGroup,
    Label: AutocompleteLabel,
    Separator: AutocompleteSeparator,
    Empty: AutocompleteEmpty,
});
export { CompoundAutocomplete as Autocomplete, AutocompleteTrigger, AutocompletePopover, AutocompleteItem, AutocompleteGroup, AutocompleteLabel, AutocompleteSeparator, AutocompleteEmpty, };
