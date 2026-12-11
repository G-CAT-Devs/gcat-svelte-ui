<script lang="ts">
	// Hairline UI · number-roll · MIT License
	// Copyright (c) 2026 Hairline UI · https://hairlineui.com/license#components
	// Svelte 5 port by GCAT contributors.

	/* ─────────────────────────────────────────────────────────
	 * NUMBER ROLL: numbers that change like an odometer
	 *
	 *   rolling   each digit is a column that rolls to its new
	 *             value, in the direction the number moved: going
	 *             up, a 9 rolls on to 0 instead of spinning back
	 *   places    new places slide open from nothing; lost ones
	 *             fold away
	 *   format    anything Intl.NumberFormat does: currency,
	 *             percent, compact ("1.2K"), decimals
	 *
	 * The real number is always there as text for screen readers
	 * and copy and paste; the columns are only what you see.
	 * ───────────────────────────────────────────────────────── */

	import { onMount } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils';
	import Digit from './digit.svelte';

	type Column = { key: string; char: string; digit: number | null };

	type Props = {
		value: number;
		/** Intl.NumberFormat options, e.g. { style: "currency", currency: "USD" }. */
		format?: Intl.NumberFormatOptions;
		/** Format in this locale everywhere. Without it, hydration uses en-US and the visitor's locale takes over after mount. */
		locales?: string | string[];
		prefix?: string;
		suffix?: string;
		/** Start from this value and roll to `value` once mounted, e.g. 0 for stats. */
		from?: number;
		/** Roll duration in ms. */
		duration?: number;
		/** Always roll this way, e.g. "down" for a countdown's seconds. Defaults to the way the number moved. */
		direction?: 'up' | 'down';
		class?: string;
	} & HTMLAttributes<HTMLSpanElement>;

	// Without `locales`, the server and the visitor's browser can format the same number differently
	// ("$29" in Node, "US$29" in an en-GB browser) and hydration would fail. So the server render and
	// the hydrating render share one fixed locale, and the visitor's own takes over straight after.
	const HYDRATION_LOCALE = 'en-US';

	/** Digits are keyed by their place counted from the right, so the units column stays the units column. */
	function columns(text: string): Column[] {
		const chars = [...text];
		const seen = new Map<string, number>();
		let place = 0;
		const out: Column[] = [];
		for (let i = chars.length - 1; i >= 0; i--) {
			const char = chars[i];
			if (/\d/.test(char)) out.push({ key: `d${place++}`, char, digit: Number(char) });
			else {
				// Symbols are keyed by how many of the same symbol sit to their right, so a comma that shifts is the same comma.
				const n = seen.get(char) ?? 0;
				seen.set(char, n + 1);
				out.push({ key: `s${char}${n}`, char, digit: null });
			}
		}
		return out.reverse();
	}

	type View = {
		text: string;
		shown: number;
		locale: string;
		columns: Column[];
		entering: ReadonlySet<string>;
		leaving: Column[];
		moved: number;
		snap: boolean;
	};

	const NOTHING_NEW: ReadonlySet<string> = new Set();

	let {
		value,
		format,
		locales,
		prefix = '',
		suffix = '',
		from,
		duration = 900,
		direction,
		class: klass = '',
		...rest
	}: Props = $props();

	let reduced = $state(false);
	let hydrated = $state(false);
	// svelte-ignore state_referenced_locally
	let shown = $state(from ?? value);
	let view = $state<View | null>(null);

	onMount(() => {
		hydrated = true;
		const media = window.matchMedia('(prefers-reduced-motion: reduce)');
		const sync = () => (reduced = media.matches);
		sync();
		media.addEventListener('change', sync);
		return () => media.removeEventListener('change', sync);
	});

	// Roll from `from` to the real value once on screen (a frame later, so the start is painted).
	$effect(() => {
		const target = value;
		const frame = requestAnimationFrame(() => (shown = target));
		return () => cancelAnimationFrame(frame);
	});

	const locale = $derived(locales ?? (hydrated ? undefined : HYDRATION_LOCALE));
	const formatter = $derived(new Intl.NumberFormat(locale, format));
	const text = $derived(`${prefix}${formatter.format(shown)}${suffix}`);
	const cols = $derived(columns(text));
	const localeKey = $derived(String(locale));

	// What changed since the last number: places that are new (they slide open and roll in from 0),
	// places that are gone (they fold away) and which way it moved. A change of locale (the visitor's
	// taking over after hydration) is not a change of number, so it swaps in place.
	$effect(() => {
		const nextText = text;
		const nextCols = cols;
		const nextShown = shown;
		const nextLocale = localeKey;
		const prev = view;

		if (!prev) {
			view = {
				text: nextText,
				shown: nextShown,
				locale: nextLocale,
				columns: nextCols,
				entering: NOTHING_NEW,
				leaving: [],
				moved: 0,
				snap: true
			};
			return;
		}
		if (prev.text === nextText && prev.shown === nextShown && prev.locale === nextLocale) return;

		const before = new Set(prev.columns.map((c) => c.key));
		const after = new Set(nextCols.map((c) => c.key));
		const snap = prev.locale !== nextLocale && prev.shown === nextShown;
		view = {
			text: nextText,
			shown: nextShown,
			locale: nextLocale,
			columns: nextCols,
			entering: snap
				? NOTHING_NEW
				: new Set(nextCols.filter((c) => !before.has(c.key)).map((c) => c.key)),
			leaving: reduced || snap ? [] : prev.columns.filter((c) => !after.has(c.key)),
			moved: Math.sign(nextShown - prev.shown),
			snap
		};
	});

	// Lost places are drawn folding away for as long as the fold takes.
	$effect(() => {
		const lost = view?.leaving;
		if (!lost?.length) return;
		const timer = window.setTimeout(() => {
			if (view) view = { ...view, leaving: [] };
		}, 420);
		return () => window.clearTimeout(timer);
	});

	const still = $derived(reduced || (view?.snap ?? true));
	const trend = $derived(direction === 'up' ? 1 : direction === 'down' ? -1 : (view?.moved ?? 0));
</script>

<span class={cn('inline-flex tabular-nums', klass)} {...rest}>
	<span class="sr-only">{`${prefix}${formatter.format(value)}${suffix}`}</span>
	<span aria-hidden="true" class="inline-flex items-baseline whitespace-pre">
		{#each view?.leaving ?? [] as c (`out-${c.key}`)}
			<span
				class="inline-block animate-[ui-col-out_400ms_cubic-bezier(0.16,1,0.3,1)_forwards] [clip-path:inset(0)]"
			>
				{c.char}
			</span>
		{/each}
		{#each cols as c (c.key)}
			{@const isNew = view?.entering.has(c.key) ?? false}
			<span
				class="inline-block {isNew && !still
					? 'animate-[ui-col-in_500ms_cubic-bezier(0.16,1,0.3,1)_both] [clip-path:inset(0)]'
					: ''}"
			>
				{#if c.digit === null}
					{c.char}
				{:else}
					<Digit
						digit={c.digit}
						{trend}
						{duration}
						reduced={still}
						rollIn={isNew}
					/>
				{/if}
			</span>
		{/each}
	</span>
</span>
