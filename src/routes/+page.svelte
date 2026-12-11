<script lang="ts">
	import { TextMorph } from '$ui/text-morph';
	import { NumberRoll } from '$ui/number-roll';

	let dark = $state(false);
	$effect(() => {
		document.documentElement.classList.toggle('dark', dark);
	});

	// text-morph: the four things it actually does.
	const states = ['Save', 'Saving', 'Saved'];
	let stateIdx = $state(0);
	const stateText = $derived(states[stateIdx]);

	const shared = ['Save', 'Saved', 'Saving'];
	let sharedIdx = $state(0);
	const sharedText = $derived(shared[sharedIdx]);

	// Under 50% shared letters -> crossfades whole instead of flinging glyphs.
	const unlike = ['Upload', 'Deleted', 'Ready'];
	let unlikeIdx = $state(0);
	const unlikeText = $derived(unlike[unlikeIdx]);

	let up = $state(true);
	const dirText = $derived(up ? 'Confirm' : 'Cancel');

	const widths = ['OK', 'Continue', 'No credits left'];
	let widthIdx = $state(0);
	const widthText = $derived(widths[widthIdx]);

	const fa = ['ذخیره', 'ذخیره شد', 'در حال ارسال'];
	let faIdx = $state(0);
	const faText = $derived(fa[faIdx]);

	// number-roll
	let count = $state(0);
	const counts = [0, 42, 128, 1284, 90210];
	let countIdx = $state(0);
	const countValue = $derived(counts[countIdx]);

	let price = $state(1250000);

	let progress = $state(0);
	$effect(() => {
		const id = setInterval(() => (progress = (progress + 17) % 100), 700);
		return () => clearInterval(id);
	});

	function next(i: number, len: number) {
		return (i + 1) % len;
	}
</script>

<svelte:head>
	<title>GCAT Svelte UI · Gallery</title>
	<meta name="description" content="Live gallery for GCAT Svelte UI components." />
</svelte:head>

<main class="min-h-screen bg-background text-foreground">
	<header class="sticky top-0 z-10 border-b border-border bg-background/85 backdrop-blur">
		<div class="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-4">
			<div class="min-w-0">
				<h1 class="truncate text-lg font-medium tracking-tight">GCAT Svelte UI</h1>
				<p class="truncate text-[13px] text-muted-foreground">
					Svelte 5 · Tailwind v4 · MIT
				</p>
			</div>
			<button
				class="h-9 shrink-0 rounded-full border border-border px-4 text-[13px] font-medium transition-colors hover:bg-accent"
				onclick={() => (dark = !dark)}
				aria-pressed={dark}
			>
				{dark ? 'Light' : 'Dark'}
			</button>
		</div>
	</header>

	<div class="mx-auto max-w-4xl px-6 py-10">
		<!-- ── text-morph ─────────────────────────────────────── -->
		<section class="mb-12">
			<div class="mb-5 flex flex-wrap items-baseline gap-3">
				<h2 class="text-lg font-medium tracking-tight">text-morph</h2>
				<p class="text-[13px] text-muted-foreground">
					Letters both texts share stay alive and slide to their new place.
				</p>
			</div>

			<div class="grid gap-4 sm:grid-cols-2">
				<article class="rounded-2xl border border-border bg-card p-5">
					<h3 class="text-[13px] font-medium">In a button</h3>
					<p class="mt-1 text-[13px] text-muted-foreground">The case it was built for.</p>
					<div class="mt-5">
						<button
							onclick={() => (stateIdx = next(stateIdx, states.length))}
							class="h-10 min-w-[7.5rem] rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground"
						>
							<TextMorph text={stateText} />
						</button>
					</div>
				</article>

				<article class="rounded-2xl border border-border bg-card p-5">
					<h3 class="text-[13px] font-medium">Shared letters</h3>
					<p class="mt-1 text-[13px] text-muted-foreground">"Sav" survives all three.</p>
					<div class="mt-5 flex items-center gap-3">
						<span class="text-2xl font-medium tracking-tight">
							<TextMorph text={sharedText} />
						</span>
						<button
							onclick={() => (sharedIdx = next(sharedIdx, shared.length))}
							class="h-8 rounded-full border border-border px-3 text-[12.5px] hover:bg-accent"
						>
							next
						</button>
					</div>
				</article>

				<article class="rounded-2xl border border-border bg-card p-5">
					<h3 class="text-[13px] font-medium">Little in common</h3>
					<p class="mt-1 text-[13px] text-muted-foreground">
						Under 50% shared, it crossfades whole.
					</p>
					<div class="mt-5 flex items-center gap-3">
						<span class="text-2xl font-medium tracking-tight">
							<TextMorph text={unlikeText} />
						</span>
						<button
							onclick={() => (unlikeIdx = next(unlikeIdx, unlike.length))}
							class="h-8 rounded-full border border-border px-3 text-[12.5px] hover:bg-accent"
						>
							next
						</button>
					</div>
				</article>

				<article class="rounded-2xl border border-border bg-card p-5">
					<h3 class="text-[13px] font-medium">Direction</h3>
					<p class="mt-1 text-[13px] text-muted-foreground">
						<code class="rounded bg-muted px-1 py-0.5 text-[12px]">up</code> rises,
						<code class="mx-1 rounded bg-muted px-1 py-0.5 text-[12px]">down</code> drops.
					</p>
					<div class="mt-5 flex items-center gap-3">
						<span class="text-2xl font-medium tracking-tight">
							<TextMorph text={dirText} direction={up ? 'up' : 'down'} />
						</span>
						<button
							onclick={() => (up = !up)}
							class="h-8 rounded-full border border-border px-3 text-[12.5px] hover:bg-accent"
						>
							flip
						</button>
					</div>
				</article>

				<article class="rounded-2xl border border-border bg-card p-5">
					<h3 class="text-[13px] font-medium">Width easing</h3>
					<p class="mt-1 text-[13px] text-muted-foreground">
						The pill resizes; words never wrap mid-morph.
					</p>
					<div class="mt-5 flex items-center gap-3">
						<span
							class="inline-flex h-9 items-center rounded-full bg-muted px-4 text-[13.5px] font-medium"
						>
							<TextMorph text={widthText} />
						</span>
						<button
							onclick={() => (widthIdx = next(widthIdx, widths.length))}
							class="h-8 rounded-full border border-border px-3 text-[12.5px] hover:bg-accent"
						>
							next
						</button>
					</div>
				</article>

				<article class="rounded-2xl border border-border bg-card p-5">
					<h3 class="text-[13px] font-medium">Persian</h3>
					<p class="mt-1 text-[13px] text-muted-foreground">
						Not tested upstream. Check RTL letter splitting.
					</p>
					<div class="mt-5 flex items-center gap-3">
						<span class="text-2xl font-medium tracking-tight" dir="rtl">
							<TextMorph text={faText} />
						</span>
						<button
							onclick={() => (faIdx = next(faIdx, fa.length))}
							class="h-8 rounded-full border border-border px-3 text-[12.5px] hover:bg-accent"
						>
							بعدی
						</button>
					</div>
				</article>
			</div>
		</section>

		<!-- ── number-roll ────────────────────────────────────── -->
		<section class="mb-12">
			<div class="mb-5 flex flex-wrap items-baseline gap-3">
				<h2 class="text-lg font-medium tracking-tight">number-roll</h2>
				<p class="text-[13px] text-muted-foreground">
					Digits roll like an odometer; new places slide in.
				</p>
			</div>

			<div class="grid gap-4 sm:grid-cols-2">
				<article class="rounded-2xl border border-border bg-card p-5">
					<h3 class="text-[13px] font-medium">Counting up</h3>
					<p class="mt-1 text-[13px] text-muted-foreground">Goes up, so 9 rolls on to 0.</p>
					<div class="mt-5 flex items-center gap-3">
						<span class="text-2xl font-medium tabular-nums tracking-tight">
							<NumberRoll value={countValue} />
						</span>
						<button
							onclick={() => (countIdx = next(countIdx, counts.length))}
							class="h-8 rounded-full border border-border px-3 text-[12.5px] hover:bg-accent"
						>
							next
						</button>
					</div>
				</article>

				<article class="rounded-2xl border border-border bg-card p-5">
					<h3 class="text-[13px] font-medium">Currency (fa-IR)</h3>
					<p class="mt-1 text-[13px] text-muted-foreground">Intl.NumberFormat does the work.</p>
					<div class="mt-5 flex items-center gap-3">
						<span class="text-xl font-medium tabular-nums">
							<NumberRoll
								value={price}
								locales="fa-IR"
								format={{ style: 'currency', currency: 'IRR', maximumFractionDigits: 0 }}
							/>
						</span>
						<button
							onclick={() => (price = Math.round(price * 0.8))}
							class="h-8 rounded-full border border-border px-3 text-[12.5px] hover:bg-accent"
						>
							−20%
						</button>
					</div>
				</article>

				<article class="rounded-2xl border border-border bg-card p-5">
					<h3 class="text-[13px] font-medium">Rapid updates</h3>
					<p class="mt-1 text-[13px] text-muted-foreground">
						Fast values re-centre instead of running off the strip.
					</p>
					<div class="mt-5 flex items-center gap-3">
						<span class="text-2xl font-medium tabular-nums tracking-tight">
							<NumberRoll value={progress} suffix="%" />
						</span>
						<span class="text-[12.5px] text-muted-foreground">every 700ms</span>
					</div>
				</article>

				<article class="rounded-2xl border border-border bg-card p-5">
					<h3 class="text-[13px] font-medium">Reduced motion</h3>
					<p class="mt-1 text-[13px] text-muted-foreground">
						Snaps into place when the OS asks for less motion.
					</p>
					<div class="mt-5 text-[12.5px] text-muted-foreground">
						Turn on “Animation effects” off in Windows Settings → Accessibility →
						Visual effects to see it.
					</div>
				</article>
			</div>
		</section>

		<footer class="border-t border-border pt-6 text-[13px] leading-relaxed text-muted-foreground">
			<p>
				<strong class="font-medium text-foreground">Accessibility:</strong> the real string is always
				in an <code class="rounded bg-muted px-1 py-0.5 text-[12px]">sr-only</code> span, so screen
				readers and copy/paste get plain text. Animated spans are
				<code class="rounded bg-muted px-1 py-0.5 text-[12px]">aria-hidden</code>.
			</p>
			<p class="mt-2">
				Components ported from <a class="underline" href="https://hairlineui.com" target="_blank" rel="noreferrer">Hairline UI</a>
				(MIT). See <code class="rounded bg-muted px-1 py-0.5 text-[12px]">ATTRIBUTIONS.md</code>.
			</p>
		</footer>
	</div>
</main>
