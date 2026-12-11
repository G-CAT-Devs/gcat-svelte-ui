# number-roll

Odometer-style number transitions. Each digit rolls to its new value; new places slide in and
removed places fold away.

## Install

Until this repository hosts a registry URL, install from this repo's source:

```powershell
npx shadcn-svelte@latest add https://<registry-host>/r/number-roll.json
```

The `<registry-host>` placeholder must be replaced with a real URL. **Do not publish or deploy
with a placeholder in it.**

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | required | Current value. |
| `format` | `Intl.NumberFormatOptions` | — | Formatting options, e.g. currency/percent/compact. |
| `locales` | `string \| string[]` | visitor locale | Explicit locale(s), e.g. `fa-IR`. |
| `prefix` | `string` | `''` | Text before formatted value. |
| `suffix` | `string` | `''` | Text after formatted value. |
| `from` | `number` | `value` | Starting value, e.g. `0` for a count-up. |
| `duration` | `number` | `900` | Roll duration in milliseconds. |
| `direction` | `'up' \| 'down'` | follows value | Force roll direction; useful for countdowns. |
| `class` | `string` | `''` | Additional Tailwind classes. |

## Usage

```svelte
<script lang="ts">
	import { NumberRoll } from '$ui/number-roll';
	let users = $state(1284);
</script>

<NumberRoll value={users} from={0} format={{ maximumFractionDigits: 0 }} />
<NumberRoll value={1250000} locales="fa-IR" format={{ style: 'currency', currency: 'IRR' }} />
```

## Behaviour and accessibility

- Digit columns repeat 0–9 so they can roll through 9→0 in the natural direction.
- `Intl.NumberFormat` supports grouping, currency, percent, compact notation and decimals.
- A fixed `en-US` locale is used for SSR/hydration until mount to prevent a hydration mismatch when
  the visitor's locale is unknown; then the visitor locale takes over unless `locales` is explicit.
- The real formatted number is in an `sr-only` span; animated columns are `aria-hidden`.
- Respects `prefers-reduced-motion` by snapping digits into place.

This is a port, not a verbatim copy: the upstream React implementation is split here into
`number-roll.svelte` plus an internal `digit.svelte`, because a Svelte snippet cannot be used as a
component. Behaviour is intended to match; treat differences as bugs and report them.

## Source

Port of [Hairline UI number-roll](https://hairlineui.com/ui/number-roll) — MIT Licence.

## Dependencies

`clsx`, `tailwind-merge` (already in this library). No extra runtime deps.
