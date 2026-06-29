let counter = 0;
export function useId(prefix = 'heroui') {
    counter++;
    return `${prefix}-${counter}`;
}
