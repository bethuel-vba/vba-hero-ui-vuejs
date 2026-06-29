import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
/**
 * Merge Tailwind CSS classes without conflicts.
 * Combines clsx (conditional classes) + tailwind-merge (dedup Tailwind classes).
 */
export function cn(...inputs) {
    return twMerge(clsx(inputs));
}
