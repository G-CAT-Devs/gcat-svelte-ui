# Attributions

This repository contains Svelte 5 ports of third-party components.

**Rule for contributors:** every component derived from an external source MUST be listed
here, and MUST keep the source project's licence header in the component file itself.

---

## Hairline UI

- **Source:** https://hairlineui.com
- **Registry:** https://hairlineui.com/r/`<slug>`.json
- **Licence of the free components and blocks:** MIT
  (https://hairlineui.com/license — section 6, "The free components (MIT)")
- **Licence holder:** Copyright (c) 2026 Hairline UI
- **What is covered:** the component library at `hairlineui.com/ui`, the free blocks, and
  everything served from the public shadcn registry at `hairlineui.com/r`.
- **What is NOT covered:** the paid **templates** and the **premium blocks**. Those are under a
  separate restrictive licence and must not be copied into this repository.

### Components ported from Hairline UI

| Component here | Hairline source | Status | Notes |
|---|---|---|---|
| `text-morph` | https://hairlineui.com/ui/text-morph | ported | Longest-common-subsequence glyph morph. Behaviour preserved; React hooks replaced with Svelte 5 runes. |
| `number-roll` | https://hairlineui.com/ui/number-roll | ported, **adapted** | Odometer digit columns. Keep Hairline's licence header. `number-roll.svelte` also defines an internal `digit.svelte`; the ported version is not line-for-line identical. |

When you port a new Hairline component:

1. Fetch it: `curl.exe --ssl-no-revoke -L -o upstream/raw/<slug>.json https://hairlineui.com/r/<slug>.json`
2. Keep the original header comment (`// Hairline UI · <slug> · MIT License`) in the Svelte file.
3. Add a row to the table above.
4. Note any behaviour you changed, and why.

### Why we do not vendor the React source

Hairline ships `.tsx`. SvelteKit cannot run JSX, and the licence permits modification, so we
port rather than depend. `upstream/` is intentionally **not** committed — the registry URL is
the source of truth, and we do not redistribute React files we do not use.

---

## shadcn-svelte

- **Source:** https://www.shadcn-svelte.com
- **Licence:** MIT
- **Use here:** registry **schema and CLI conventions only** (`registry.json`,
  `registry-item.json`, `components.json` layout). We do not vendor shadcn-svelte components.

---

## Fonts, icons, and other assets

Add a row here for any asset that ships in `static/`.
