import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind classes, later ones winning.
 *
 * Same helper shadcn-svelte ships, so classes written for a shadcn component
 * behave the same way here.
 */
export function cn(...inputs: ClassValue[]): string {
	return twMerge(clsx(inputs));
}
