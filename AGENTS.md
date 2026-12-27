# AGENTS.md

Rules and principles for agents working on **this** project.

---

## 1. Core Rules

### 1.0 Document Conventions

When updating this document, append new information or sections. Do NOT delete or overwrite existing content unless explicitly directed. Always ask before making structural changes. When in doubt, keep it.

### 1.1 Forbidden Patterns

The following are **strictly prohibited**:

- Hardcoded secrets, API keys, or credentials — including in `public/` or client-side `.astro` scripts, which ship to the browser.
- `eval()` / `exec()` at any level.
- `*` imports (`import * as x` is the only permitted star form — no blanket re-exports of everything).
- Mutating an array while iterating over it.
- `dangerouslySetInnerHTML` / raw HTML injection with any non-literal input.
- Debug `console.log` left in committed code.
- Committing `dist/` or `.astro/` (already gitignored — do not un-ignore them).

### 1.2 Security Rules

Static site, no backend, no auth. Everything shipped to `dist/` is public — there is no server to protect anything.

- No secrets client-side: never put API keys, tokens, or credentials in `src/`, `public/`, or client-side scripts. Client code ships to the browser verbatim.
- Escape/validate any CMS- or user-supplied content. Astro escapes interpolated expressions by default — do not bypass that (no `dangerouslySetInnerHTML`, no `set:html` with untrusted input).
- External links in content must be `https://`.
- No server-only packages: no serverless adapters, no `node:` APIs in client scripts. This site is static-only.

### 1.3 Git Operations

- **Never rebase under any circumstance without explicit agreement from the user.** Never assume your decision is correct.
- **Never amend a commit.** Use additional commits instead.
- Never force push.
- **Skill execution is NOT implied authorization for branches, pushes, or PRs.** A skill's directives do not authorize creating a branch, pushing, or opening a PR. Do these only when the user explicitly asks. Never commit directly to `main`.
- **One `ovnfs` checkout per change, on its own branch, inside the checkout.** `ovnfs` is a copy-on-write sandbox of the folder as it exists at open time — it is not a git worktree and creates no branch. The checkout inherits `origin`, so it is a full workspace: commit and push to its branch from inside `$P`; `land` is not required. Explore is read-only: no checkout. Before the first file-creating step (e.g. `openspec propose`), open the checkout while the main folder is on `main` and create its branch there: `P=$(ovnfs new --name <change>)` then `git -C "$P" checkout -b <type>/<change>`. Do NOT create the branch in the main folder first — a checkout opened from a folder already on another change's branch inherits that branch, so parallel changes collide on one branch. The main folder stays on `main` and is never used for a change's edits; it only pulls after a PR merges. All edits, verification, commits, and pushes happen in `$P` only; never edit files directly in the main repo folder, including `AGENTS.md` itself. Use the default `new` (not `--rev`, which drops uncommitted edits) for real work; `--rev` / `ovnfs run --rev` is for disposable verification only. Use a single checkout for the whole change — propose, spec tweaks, implement, verify, and archive all happen inside it. Parallel changes get parallel checkouts and branches: `ovnfs new --name <change-a>` and `ovnfs new --name <change-b>`, each branched in its own checkout. A checkout inherits the main folder's uncommitted and untracked files at open time, so open each checkout before its first edit and never open a second change's checkout after the first change's files already exist in the main folder. A checkout's refs are a copy from open time: `git fetch origin` and merge `origin/main` before pushing if another change may have merged meanwhile. Do not use `ovnfs apply` for implementation; reserve it for an uncommitted handoff only.
- **Do not land; close only on manual request.** Push, then leave the checkout open for review feedback and follow-up commits — do not `ovnfs rm` it on push. Close it with `ovnfs rm <change>` only when the user explicitly asks. The branch lives on the remote and is PR'd there; after the PR merges, update the main folder with `git pull` on `main`. Do not `ovnfs land`: landing would put the commits on whatever branch the main folder happens to be on. Nothing unpushed survives `ovnfs rm` — commits that were never pushed are gone, so push before closing. First push sets the upstream: `git push -u origin <type>/<change>`.

### 1.4 Core Principles

- **DRY**: Extract repeated markup into `src/components/` and shared page shells into `src/layouts/`. Centralize configuration in `astro.config.mjs`. No copy-paste blocks greater than three lines.
- **KISS**: Prefer simple, readable code over clever solutions. If a solution requires more than three levels of indentation or a helper function with more than 10 lines, reconsider it.
- **YAGNI**: Do NOT build features, abstractions, or configurations not required by the current spec. No generic "future-proof" wrappers. Ad-hoc solutions are acceptable as long as they serve a present requirement.
- **No Unneeded Refactoring**: Do not refactor working code for style, naming, or structure unless it directly addresses a bug, improves performance, or is required by the current spec. Refactoring without a clear purpose wastes time and introduces risk.
- **Single Responsibility**: Each module, component, and function must have one reason to change.
- **Open/Closed**: Extend via composition — not by modifying existing logic.
- **Dependency Inversion**: Depend on abstractions for external services. Inject implementations.

---

## 2. Project Context

Static portfolio site built with Astro 7 and pnpm, deployed to GitHub Pages (user site `kennethjyang.github.io`) automatically by an external CI/CD pipeline. Agents never deploy manually and never create a GitHub Actions workflow for it.

### 2.0 Expected Project Layout

```
astro.config.mjs
package.json
pnpm-lock.yaml
tsconfig.json
.prettierrc.json
public/        # static assets (e.g., favicons)
src/
  pages/      # file-based routes
  components/  # PascalCase.astro (create only when first used)
  layouts/    # shared page shells (create only when first used)
  styles/     # global CSS (create only when first used)
```

### 2.1 Quick Commands

| Command                                                  | Purpose                          |
| -------------------------------------------------------- | -------------------------------- |
| `pnpm dev`                                               | Dev server (foreground)          |
| `astro dev --background`                                 | Dev server (background)          |
| `astro dev stop` / `astro dev status` / `astro dev logs` | Manage the background dev server |
| `pnpm check`                                             | Type-check (`astro check`)       |
| `pnpm format`                                            | Format all files with Prettier   |
| `pnpm format:check`                                      | Verify formatting                |
| `pnpm build`                                             | Production build to `dist/`      |
| `pnpm preview`                                           | Preview the production build     |

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

### 2.2 Styling

- **Tailwind CSS 4** (`tailwindcss`, `@tailwindcss/vite`) — utility-first styling via `src/styles/global.css`.
- **daisyUI 5** — component classes (`btn`, `hero`, etc.) layered on Tailwind, enabled with `@plugin "daisyui"` in `src/styles/global.css`.

---

## 3. Astro / TypeScript Conventions

### 3.1 Language & Tooling

- **Node**: `>=22.23.4` (from `package.json` `engines`).
- **Package manager**: `pnpm` — the **only** supported package manager. Never use `npm`/`yarn`/`pip`.
- **Framework**: Astro 7.
- **Type checking**: TypeScript via `astro/tsconfigs/strict` (already configured in `tsconfig.json`); run `pnpm check` (`astro check` via `@astrojs/check`).
- **Formatting**: Prettier + `prettier-plugin-astro` (`.prettierrc.json` is authoritative).
- **No test framework, no pre-commit hooks.**

### 3.2 Style

- Prettier config is authoritative: Astro docs defaults (2 spaces, double quotes).
- Components: `PascalCase.astro` in `src/components/`; pages: lowercase file names in `src/pages/`.
- TypeScript functions: `camelCase`; constants: `UPPER_SNAKE_CASE`.
- All component props typed with an exported `interface Props` in the frontmatter script.
- Private helpers prefixed with `_`.

### 3.3 Error Handling

- No server runtime exists. A failed `pnpm check` / `pnpm build` is the error boundary.
- Never swallow build errors with `--silent` or by suppressing diagnostics.

### 3.4 Client JavaScript

- Client scripts only when a page genuinely needs interactivity; prefer static markup + CSS.
- No blocking/synchronous XHR patterns; use `client:*` directives only where interactivity is required.

### 3.5 Testing

- **None.** Unit/integration tests are not used on this portfolio site.
- Verification is `pnpm check` + `pnpm build` + `pnpm preview` smoke test (see §8).

### 3.6 Code Comments

- **Default to no comments.** Write self-documenting code using clear naming and small, focused functions. If logic feels unclear, refactor it instead of adding an explanatory comment.
- **Never explain _what_ the code does.** Do not summarize loops, assignments, function calls, or step-by-step control flow, and do not add section banners or narrative docstrings for obvious signatures.
- **Only explain _why_ (non-obvious constraints).** A comment is allowed only to capture external constraints, invariants, subtle race conditions, bug workarounds, or business rules that cannot be inferred from the code or types alone.
- **Keep comments literal and concise.** Use plain technical terms (no metaphors, filler, or conversational phrasing).
- **Update or delete stale comments.** Whenever you modify code, remove or update adjacent comments that no longer match the implementation. Never leave orphaned TODOs or historical notes about what used to be there.

---

## 4. Framework Conventions

### 4.1 Astro / Routing

- File-based routing in `src/pages/`. Layouts wrap pages; never duplicate `<html>` shells.
- Content collections (when added) must use Zod schemas and live under `src/content/`.
- Images via `astro:assets` (`<Image>` / `astro/assets`), not raw `<img>` with local paths.

### 4.2 Static Output

- `output` stays at the default `static`. Never add an SSR adapter, `prerender = false`, or server endpoints — GitHub Pages serves `dist/` only.

### 4.3 Environment

- No runtime env config needed. If a public value is ever needed, use `import.meta.env.PUBLIC_*` and never commit `.env` (already gitignored).

---

## 5. Git Conventions

### 5.1 Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add about page
fix: correct favicon path
docs: update AGENTS.md with new config variables
chore: pin all dependencies in pnpm-lock.yaml
```

### 5.2 Branching

- Main branch is `main`.
- Feature branches: `feat/<short-desc>` or `fix/<short-desc>`.
- **One branch per change, created inside its `ovnfs` checkout** (`git -C "$P" checkout -b <type>/<short-desc>`), never in the main folder. The main folder stays on `main` and only ever pulls; a non-`main` branch in the main folder is a leftover, not a workspace for new work — do not work on it as-is, and do not branch off it. When on `main` and a change is requested, open a checkout first, then branch inside it instead of editing `main` directly.
- Never push or open a PR unless the user explicitly asks. Push from inside the checkout (`git push -u origin <type>/<short-desc>` on first push), never from the main folder. Leave changes unpushed / uncommitted-on-remote; report what was changed and let the user decide.

### 5.2.1 Agent Workflow

Default workflow (no branch, push, or PR unless the user asks):

1. Open one `ovnfs` checkout per change while the main folder is on `main`, and create its branch inside it: `P=$(ovnfs new --name <change>)`, then `git -C "$P" checkout -b <type>/<short-desc>`. The branch lives in the checkout, not the folder. If the main folder is on a non-`main` branch, switch it back to `main` first; never create the branch in the main folder first.
2. Write, commit, and push in `$P` only (verify in the checkout: `pnpm format:check`, `pnpm check`, `pnpm build`). Parallel changes use parallel checkouts, each with its own branch; the main folder is never edited for a change. Never edit files directly in the main repo folder, including `AGENTS.md` itself. First push sets the upstream: `git push -u origin <type>/<short-desc>`.
3. When pushed, leave the checkout open — do not close it on push, and do not `ovnfs land`. The branch is PR'd on the remote; after the PR merges, update the main folder with `git pull` on `main`. Close the checkout with `ovnfs rm <change>` only when the user explicitly asks. Stop. Do not push and do not open a PR unless the user explicitly asks. Report the branch, files changed, and verification results.
4. Never commit or push directly to `main` or `master` — but also never assume the user wants a commit/push at all; commit only when asked, or when a skill explicitly requires it and the user has agreed to that skill's workflow for this task.

### 5.3 Code Review

- All changes require at least one other reviewer (automated checks are mandatory but not sufficient).
- No merging without passing CI. Here, CI means the Pages deploy build (`astro build`) succeeding — there is no lint/test CI gate.
- PR descriptions must reference related items from design documents.

### 5.4 Pull Request Templates

No `.github/PULL_REQUEST_TEMPLATE.md` exists today. If one is added, it MUST be used when creating PRs — fill out every section, do not leave any section blank; if a section does not apply, write `N/A` rather than skipping it. Create a template only if the user asks.

---

## 6. Operational Rules

### 6.1 Dev server (background)

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

### 6.2 Build & Deploy

`pnpm build` emits `dist/`. Deployment is automatic via the CI/CD pipeline on merge to `main`. Do not add workflows, do not set `base`/`site` in `astro.config.mjs` (user site = root domain), and do not deploy manually.

### 6.3 No tests, no coverage gate

There is no pre-commit hook and no coverage requirement; do not invent one. `pnpm check` + `pnpm build` are the gates.

### 6.4 Dead code

Remove code that can never execute. Remove imports/components made unused by a change.

---

## 7. Session Learnings

Discovery notes about the codebase.

- pnpm-only repo (lockfile: `pnpm-lock.yaml`).
- Astro 7.5.2; `tsconfig` already `strict`.
- No `.github/` directory exists today.
- Favicons live in `public/`.
- Parallel `openspec` changes: one `ovnfs` checkout + one branch per change, branch created inside the checkout. A checkout opened from a folder already on a feature branch inherits that branch, and a checkout opened after another change's files exist in the main folder inherits those files — open each checkout before its first edit and branch inside it. The `openspec-*` skills contain no `ovnfs` or branch guidance; §1.3/§5.2.1 is the only gate for this.
- Checkouts inherit `origin`: commit and push from inside the checkout (`git push -u origin` first time), no `land`. Leave the checkout open after pushing; `ovnfs rm` only on a manual request. Refs are frozen at open time, so `git fetch origin` and merge `origin/main` before pushing if another change may have merged. Unpushed commits do not survive `ovnfs rm`.

---

## 8. Checklist Before Marking a TODO Complete

- [ ] `pnpm format:check` passes.
- [ ] `pnpm check` reports zero errors.
- [ ] `pnpm build` succeeds.
- [ ] Preview smoke test done.
- [ ] No hardcoded secrets or client-side secrets introduced.
- [ ] No adapter/`base`/`site` added.
- [ ] Change is not on `main` (checkout opened from `main`, branch created inside the checkout); no push/PR was made unless the user explicitly asked.
