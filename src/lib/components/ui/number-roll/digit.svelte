<script lang="ts">
	// Hairline UI · number-roll · MIT License
	// Copyright (c) 2026 Hairline UI · https://hairlineui.com/license#components
	// Svelte 5 port by GCAT contributors.

	const SETS = 5; // the strip repeats 0–9 five times so a roll never runs out of digits
	const MIDDLE = 20;
	const EASE = 'cubic-bezier(0.16,1,0.3,1)';
	/** The strip as one text node, a digit a line: fifty lines, but one element to lay out instead of fifty. */
	const STRIP = Array.from({ length: SETS * 10 }, (_, i) => i % 10).join('\n');

	type Props = {
		digit: number;
		trend: number;
		duration: number;
		reduced: boolean;
		rollIn: boolean;
	};

	let { digit, trend, duration, reduced, rollIn }: Props = $props();

	// Where the strip starts: a digit that arrives after the first paint rolls in from 0. The strip's position from then on
	// lives in a plain variable and goes straight to the element, so a roll never re-renders.
	// svelte-ignore state_referenced_locally
	const start = MIDDLE + (rollIn ? 0 : digit);
	let pos = start;
	let strip = $state<HTMLSpanElement | null>(null);

	function place(next: number, animate: boolean) {
		if (!strip) return;
		strip.style.transition = animate ? `transform ${duration}ms ${EASE}` : 'none';
		strip.style.transform = `translateY(${(-next * 100) / (SETS * 10)}%)`;
	}

	$effect(() => {
		const target = digit;
		const way = trend;
		const still = reduced;
		const current = pos;
		const showing = ((current % 10) + 10) % 10;
		if (showing === target) return;
		if (still) {
			pos = MIDDLE + target;
			place(pos, false);
			return;
		}
		const up = way > 0 || (way === 0 && target > showing);
		let next = up ? current + ((target - showing + 10) % 10) : current - ((showing - target + 10) % 10);
		// Values arriving faster than a roll (a progress percent) never let it re-centre, so before it runs off the strip,
		// jump the strip back by whole sets mid-roll (it looks identical) and roll on from there.
		if (next < 10 || next > SETS * 10 - 11) {
			const shift = Math.round((next - MIDDLE) / 10) * 10;
			if (strip?.offsetHeight) {
				let visual = current;
				try {
					visual = -new DOMMatrixReadOnly(getComputedStyle(strip).transform).m42 / (strip.offsetHeight / (SETS * 10));
				} catch {
					// Reads as the resting position when the transform cannot be parsed.
				}
				strip.style.transition = 'none';
				strip.style.transform = `translateY(${(-(visual - shift) * 100) / (SETS * 10)}%)`;
				void strip.offsetHeight;
			}
			next -= shift;
		}
		pos = next;
		place(next, true);
	});

	// After a roll, quietly re-centre on the middle set so the next roll always has room.
	function settle() {
		pos = MIDDLE + (((pos % 10) + 10) % 10);
		place(pos, false);
	}
</script>

<span class="relative inline-block [clip-path:inset(0)]">
	<span class="invisible">{digit}</span>
	<span
		bind:this={strip}
		aria-hidden="true"
		class="absolute inset-x-0 top-0 block whitespace-pre text-center"
		style="transform: translateY({(-start * 100) / (SETS * 10)}%);"
		ontransitionend={settle}>{STRIP}</span
	>
</span>
