---
name: Cloning an external repo into this repo's OpenAPI-first stack
description: How to handle "exact/pin-to-pin clone" requests when the source repo's hand-rolled server contract must be ported into this monorepo's OpenAPI codegen + shared lib/db conventions.
---

When a user asks for an exact, no-changes clone of a GitHub repo that uses a
hand-rolled Express/client contract (not OpenAPI), the *content and behavior*
must be preserved exactly, but the *structural conventions* of this repo
(OpenAPI spec → codegen → generated hooks, `lib/db` per-table schema files)
still apply — there is no way to avoid translating the contract.

**Why:** This repo has no mechanism for a hand-rolled fetch/routes contract to
coexist with the codegen pipeline; skipping codegen would violate the
repo's own architecture skill. The user's "no changes" instruction is about
product behavior, not internal plumbing.

**How to apply:**
- Translate the source's routes/schema into `lib/api-spec/openapi.yaml` +
  `lib/db/src/schema/*`, run codegen, then rewrite raw-fetch hooks to call the
  generated hooks (`use<Verb><Entity>` from `@workspace/api-client-react`).
- If the source has an apparent bug (e.g. a page queries an endpoint the
  source server never defined), preserve the bug rather than fixing it —
  don't add the missing endpoint. Confirm this reading of "exact clone"
  matches user intent if it's ambiguous, but default to literal fidelity.
- Tailwind v3 `tailwind.config.ts` (JS config) has no direct equivalent if
  the scaffold uses Tailwind v4's CSS `@theme`/CSS-variable approach in
  `index.css`. Translate palette/radius/font tokens into that scaffold's
  existing CSS variable names (it usually already stubs them, e.g. as
  `red` placeholders) instead of adding a v3 config file.
- No default `queryFn` exists on this scaffold's `QueryClient` by default;
  if ported code relies on a source app's implicit default queryFn pattern
  (raw `useQuery` without an explicit `queryFn`), add one explicitly in
  `App.tsx`'s `QueryClient` config.
