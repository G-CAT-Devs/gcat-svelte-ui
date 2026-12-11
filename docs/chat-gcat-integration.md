# Chat-GCAT integration playbook

This is the proposed workflow for using GCAT Svelte UI components in the Open WebUI fork at
`F:\gcat\chat-gcat`. This is a guide only; it does not install or publish anything.

## Current status

- `chat-gcat` uses Svelte 5 and Tailwind v4.
- Its own components generally use `base-*` theme tokens; this library uses shadcn-compatible
  tokens (`background`, `card`, `muted`, `primary`, `border`, `ring`). Map/adapt tokens when copying.
- The library registry is not hosted yet. Do not use a placeholder registry URL in a production app.
- `text-morph` was already integrated into `ConsecutiveDetailsGroup.svelte` as a local port and
  deployed. Future shared components should be imported through a release/registry after it exists.

## When a hosted registry is available

1. In `chat-gcat`, create or update `components.json` with aliases that do not collide with the
   existing Open WebUI structure (e.g. UI source goes under `src/lib/components/ui`).
2. Add the registry source to the `registries` map, for example `@gcat`, using the actual published
   HTTPS URL. Do not guess this URL.
3. Install the component from a feature branch with the pinned CLI version used by the repo.
4. Review copied files and all transitive dependencies. Registry installation copies source; it is
   not a package sandbox.
5. Adapt theme tokens to the chat UI, then run `svelte-check`, frontend tests and a full production
   build. Check RTL, dark mode, keyboard use and reduced motion.
6. Use a feature branch and PR. Pushing `main` triggers production deployment; never use `main` for
   testing.
7. Deploy through the actual server-of-record compose at `/opt/stacks/chat`, not the legacy
   `/opt/chat-gcat` directory, until deployment configs are reconciled. Verify `/health` and the
   public URL after deployment.

## Until the registry is published

For a prototype, copy the needed Svelte component and any helper into `chat-gcat` on a feature
branch. Preserve attribution/license comments. Avoid adding it to the production app until CI and
review pass.

## Rollback

Prefer `git revert` on the merge commit, then push to `main` only after confirming the deployment
workflow and recovery path. Keep the prior image digest noted before deploying. See
`MEMORY/chat-gcat-textmorph.md` in the shared GCAT workspace for the verified deployment incident
and the correct stack path.
