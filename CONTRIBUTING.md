# Contributing

Thanks for helping build GCAT's shared Svelte UI. This repository aims to make components
portable, accessible, attractive, and straightforward to install.

## Before opening an issue

Search existing issues first. For a new component proposal, include:

- What user/product problem it solves.
- A reference link and screenshot/video if derived from another design.
- The source licence (link to the exact licence text; don't assume all pages on a site share it).
- Proposed props, state transitions and events.
- Keyboard/focus behavior, RTL, dark mode and reduced-motion expectations.
- Whether it is generic or specific to a GCAT product.

## Component contribution checklist

1. **Source and licence:** record source URL, author/copyright, licence and any restrictions in
   `ATTRIBUTIONS.md`; keep the original copyright/licence notice in source files.
2. **Port thoughtfully:** don't translate React hook syntax line-by-line. Use Svelte 5 runes,
   snippets/attachments and idiomatic Svelte lifecycle. Keep the behavior; document intentional
   differences.
3. **Portability:** no app-specific stores or API imports. Props/events should be explicit.
   Use `cn()` from `$lib/utils` only when Tailwind class merging is useful.
4. **Accessibility:** semantic markup, keyboard support, visible focus, accessible names, screen
   reader text, and `prefers-reduced-motion` for non-essential motion.
5. **Direction/theme:** test LTR and RTL, light and dark themes. Prefer logical properties where
   possible; consume the shared design tokens rather than hard-coded colors.
6. **Gallery:** add an interactive example to `src/routes/+page.svelte`; include a Persian/RTL
   sample when text/direction is relevant.
7. **Docs:** add `docs/components/<name>.md` with props, examples, dependencies, caveats and source
   attribution.
8. **Registry:** add the component to `src/lib/registry/registry.json`; run `pnpm registry:build`.
9. **Verification:** `pnpm check`, `pnpm build`, `pnpm registry:build` must pass. Include test notes
   in the PR description; don't claim browser behavior you did not inspect.
10. **Review:** at least one maintainer reviews licensing, accessibility and visual behavior before
    merge.

## Commit and PR conventions

- Small, focused commits. Suggested: `feat(component): add text-morph`.
- One component or one infrastructure concern per PR where practical.
- PRs should include before/after screenshots or a short recording for visual changes.
- Avoid unrelated formatting or dependency updates.

## Adding a component from a public shadcn registry

Always inspect the source and licence before installing. Registry items execute/modify project
code like any other dependency. Keep the upstream attribution. If the item is React/TSX, it cannot
run directly in Svelte: port it and replace React-specific primitives with Svelte/Bits UI
counterparts.
