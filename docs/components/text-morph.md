# text-morph

Animated text that morphs between two strings by keeping shared letters in place.

## Install

No registry is hosted yet. Until one is announced, copy the component from
`src/lib/components/ui/text-morph/` in this repository, or install from a local registry.
When a real URL exists, the command will be:

```powershell
npx shadcn-svelte@latest add https://<registry-host>/r/text-morph.json
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `string` | required | The string to show. Changing it animates the morph. |
| `duration` | `number` | `460` | Morph duration in milliseconds. |
| `direction` | `'up' \| 'down'` | `'up'` | Where new letters come from: below (`up`) or above (`down`). |
| `animateWidth` | `boolean` | `true` | Ease the container width to fit the new text. Turn off for wrapping text. |
| `class` | `string` | `''` | Additional Tailwind classes. |

## Usage

```svelte
<script lang="ts">
	import { TextMorph } from '$ui/text-morph';
	let state = $state('Save');
</script>

<button class="h-10 min-w-[7.5rem] rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground">
	<TextMorph text={state} />
</button>

<button onclick={() => state = state === 'Save' ? 'Saving' : 'Saved'}>Cycle</button>
```

## Behaviour

- **Shared letters:** longest common subsequence is kept; those letters slide to their new positions.
- **Little overlap (< 50%):** whole string crossfades instead of flinging individual letters.
- **Leaving letters:** lift away and blur out from their old positions.
- **Width easing:** container width eases between measurements; words never wrap mid-morph.
- **Reduced motion:** swaps instantly without blur or travel.
- **Accessibility:** real string lives in an `sr-only` span; animated spans are `aria-hidden`.

## Source

Port of [Hairline UI text-morph](https://hairlineui.com/ui/text-morph) — MIT Licence.

## Dependencies

`clsx`, `tailwind-merge` (already in this library). No extra runtime deps.
