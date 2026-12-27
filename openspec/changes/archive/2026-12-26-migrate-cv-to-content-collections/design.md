# Design

## Context

`src/data/cv.ts` currently exports all CV/resume arrays and interfaces. `src/pages/index.astro` hardcodes both views and maps those arrays into ten entry components. The Typst files under `~/Downloads/CV/` are content references, not runtime inputs.

Astro 7.5.3 supports content-layer collections with `glob()` loaders and JSON data entries, with Zod bundled. The project has no test framework; verification is formatting, `pnpm check`, `pnpm build`, and a preview smoke test.

## Goals / Non-Goals

**Goals:**

- Define independent `cv` and `resume` collections with one JSON file per section and explicit Zod schemas.
- Render both views from collection data while preserving section order and array entry order.

**Non-Goals:**

- No backwards compatibility with `src/data/cv.ts`; remove it.
- No derivation or runtime sharing between collections; duplicated text is accepted for now.
- No hero, theme switcher, navbar, search, dependency, or test-framework changes.

## Decisions

### Collection files and loader

Use `src/content.config.ts` with `defineCollection` and `glob()` loaders for `cv` and `resume`, using pattern `*.json` and bases `./src/content/cv` and `./src/content/resume`. Use the content-layer API rather than legacy `type: "data"`, because Astro 7 skips non-content-layer collections unless backwards compatibility is enabled.

The files are:

```text
src/content/cv/
  summary.json
  contacts.json
  work.json
  education.json
  publications.json
  conferences.json
  fellowships.json
  awards.json
src/content/resume/
  contacts.json
  education.json
  publications.json
  recent-work.json
  fellowships-awards.json
  achievements.json
```

Each file has a `kind` literal matching its section. List sections use an `entries` array. The singleton summary uses `text`; contacts use an `entries` array of links. A uniform `entries` shape for summary was rejected because it adds indirection without value.

### Schemas

Define a shared segment schema as a union of a plain string or `{ href, text }`. Keep `href` as a string so `mailto:` and external URLs both validate. Define section-specific Zod schemas for CV work, education, publications, and dated entries; resume education, publications, recent work, fellowships/awards, and achievements. Each collection schema is a discriminated union on `kind`.

Resume publications contain only title and citation, matching `Resume.typ`; CV publications retain venue and extra text. Dates remain free-form strings. A generic shared entry schema was rejected because it would weaken section-specific validation.

Schemas and inferred entry types live in `src/content.config.ts`. Components use type-only imports from that module, so no runtime config module is imported by the browser or components.

### Rendering and ordering

`src/pages/index.astro` keeps a hardcoded ordered map for each view containing the collection, `kind`, heading behavior, and component. It loads each collection once, selects the matching section, and renders it. Contacts remain a link list before the other sections in both views; summary remains CV-only.

Entries render in their JSON array order. There is no date sorting, filename sorting, or per-entry `order` field. Section order remains in the hardcoded map as requested.

### Content migration

Use current `src/data/cv.ts` text as the migration baseline and the Typst files for section structure. Duplicate contacts and resume-specific text into the resume collection rather than deriving them from CV entries. Do not copy Typst typos or visual styling.

## Risks / Trade-offs

- Duplication can drift between collections → accepted for this change; future consolidation would be a separate decision.
- A section file can be added without updating the hardcoded map → keep the map explicit and verify every section in preview; unknown kinds are not rendered automatically.
- JSON segment arrays are verbose → accepted to preserve inline links without introducing a Markdown parser.
- Manual migration can omit entries → verify both tabs and print layout in preview; `pnpm check` catches schema/component type mismatches.

## Migration Plan

1. Add `src/content.config.ts` with shared segment types, section schemas, and both collection definitions.
2. Migrate each section to its JSON file, preserving array order and duplicating resume content where required.
3. Update `src/pages/index.astro` to load collections and render through the hardcoded section maps.
4. Update entry components to use inferred collection types and remove all imports from `src/data/cv.ts`; delete that module.
5. Run `pnpm format:check`, `pnpm check`, and `pnpm build`, then preview both tabs and print output.

Rollback is a revert of the migration change. Do not restore `src/data/cv.ts` as a compatibility shim.
