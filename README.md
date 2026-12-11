# GCAT Svelte UI

**A shared Svelte 5 component collection for GCAT products.** Components are distributed as
source through a shadcn-svelte-compatible registry, so each consuming project owns and can
customize the files it installs.

> This repo is a **starter foundation**. Two components are ported (`text-morph`, `number-roll`);
> the gallery, registry, docs and CI are being established. It is not yet published as a hosted
> registry or npm package.

## Why this repo?

- A shared place for the team to port and review interactive UI components.
- Svelte 5 + TypeScript + Tailwind CSS v4 as the common implementation target.
- Open, copyable code: installed components live in the consuming app, not hidden in `node_modules`.
- A live gallery and CI make contributions visible and regressions catchable.
- A registry format that can later be served from GitHub Pages or another static host.

## Current components

| Component | Description | Source / licence |
|---|---|---|
| [`text-morph`](docs/components/text-morph.md) | Morph short changing labels by keeping shared letters in place | Hairline UI, MIT; see [ATTRIBUTIONS.md](ATTRIBUTIONS.md) |
| [`number-roll`](docs/components/number-roll.md) | Odometer-style number transitions and Intl formatting | Hairline UI, MIT; see [ATTRIBUTIONS.md](ATTRIBUTIONS.md) |

Both are **ports**, not verbatim copies: the source is React `.tsx`, which SvelteKit cannot run.

## Quick start

```powershell
corepack enable
pnpm install
pnpm dev
```

Open the Vite URL printed by the dev server. Run checks with:

```powershell
pnpm check
pnpm build
pnpm registry:build
```

## How the registry is intended to work

The source of truth is [`src/lib/registry/registry.json`](src/lib/registry/registry.json). A build
script emits one `registry-item.json` per component. When hosted, consumers will be able to add
components with a command similar to:

```sh
npx shadcn-svelte@latest add https://<registry-host>/r/text-morph.json
```

The registry is **not published yet**. Until a URL is announced, use the Svelte source directly
or install from a local test registry. See [the chat-gcat playbook](docs/chat-gcat-integration.md)
for the planned consumer workflow.

## Development rules

- Read [CONTRIBUTING.md](CONTRIBUTING.md) and [ATTRIBUTIONS.md](ATTRIBUTIONS.md) before adding a component.
- Keep source/license headers for derivative ports.
- Include reduced-motion behavior, accessibility, dark mode and RTL coverage where relevant.
- Add a gallery example and tests for every component PR.
- Avoid app-specific imports in components; keep them portable.

## License

The repository's own contributions use MIT. Third-party sources keep their own notices; see
[ATTRIBUTIONS.md](ATTRIBUTIONS.md). Hairline UI paid templates and premium blocks are not included.
