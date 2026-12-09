# Project Portfolio

A responsive, static portfolio built with Astro, TypeScript, HTML, and custom CSS. It is designed for GitHub Pages and uses project Markdown files as its content source.

Project content is stored in one Markdown file per real project under `src/content/projects/`.

## Local development

```sh
pnpm install
pnpm dev
```

Useful checks:

```sh
pnpm check
pnpm build
pnpm preview
```

`pnpm build` writes the complete static site to `dist/`. To view that exact production build locally, run `pnpm preview` and open the local address shown by Astro. Opening `dist/index.html` directly with the `file://` protocol is not reliable because browsers resolve multi-page routes and compiled assets differently outside a web server.

## Content

- Edit personal details and external links in `src/data/site.ts`.
- Add one English Markdown file per project in `src/content/projects/`.
- Add matching Portuguese and Spanish files under `src/content/project-translations/pt/` and `src/content/project-translations/es/`, using the same project slug. Each translation contains `summary` and `role` frontmatter plus the full Markdown body. Both translations are required when building project pages; the selected site language updates cards, metadata, and the visible body immediately.
- Use one short, functional sentence for `summary` in each language. Completed detail pages are organized into `./problem`, `./contribution`, and `./results`; preserve documented limitations and avoid unsupported outcome claims. HTML headings use language-prefixed IDs (`en-problem`, `pt-problem`, `es-problem`, etc.) so the three pre-rendered translations have unique anchors.
- Keep every tag lowercase and free of spaces, for example `operating-systems`, `academic`, and `typescript`.
- Use the semester format `YYYY-01` or `YYYY-02`.
- Put project media under `public/images/projects/<project-slug>/`.
- Project priority and the order within each group live in `src/data/project-priorities.ts`. Lower numbers come first; the homepage displays the first six priority-1 projects. Unlisted academic projects use priority 7 and then descending semester.
- AlfaChat, AutoWallpaper, and bernoully are scaffolded with `placeholder: true`, Latin sample copy in all three languages, and individual `cover.svg` assets. Replace the content and image, add the actual `period` and `repository`, and change `placeholder` to `false` when ready. Missing dates and repositories are only permitted for placeholders; no technology tags are invented for upcoming projects.
- Skills shows the five most frequent programming languages and libraries per category, counting each tag once per project. Ties use alphabetical display names. Each chip opens `/projects/?q=%23<tag>`; the selected search is restored from the URL and kept in sync when filters change.
- Selected search tags remain visible outside the collapsed filter panel and can be removed individually. Opening a project records a per-tab list context (filters, open panel, card offset, and keyboard focus). The detail page's return links restore the matching result list; browser back respects cached documents. Fresh searches start normally. Storage failures retain a usable filtered return URL. Card URLs acquire return context only when activated, keeping idle links clean for crawlers.
- Mobile navigation shows section labels only in the icon tooltips on hover or keyboard focus. Rail controls, language flags, theme toggle, and filter actions have targets of at least 44 CSS pixels; the six rail items fit a 320-pixel viewport.
- Theme and interface language follow the operating system and browser preferences by default (Portuguese, English, or Spanish, with English as fallback). Manual selections last for the current tab session; system changes continue to apply until a manual choice is made.

## Search and sharing

The production URL defaults to `https://jg2alv.github.io`, including local builds so canonical links never point at localhost. `SITE_URL` and `PUBLIC_BASE_PATH` can override deployment settings.

Pages include canonical links, author metadata, Open Graph/Twitter previews, and JSON-LD connecting the full name, public handles (`jgvaz`, `jg2alv`), and linked profiles. Project pages add breadcrumb and source-code metadata. Update identity aliases in `src/data/site.ts`; the sharing image is `public/images/social-preview.png`.

`/sitemap.xml` is generated from completed projects plus the homepage and archive. `/robots.txt` advertises its production URL. Placeholder detail pages and the 404 page use `noindex`; placeholders are excluded from the sitemap and their card text is excluded from search snippets. After deployment, submit the sitemap and inspect the homepage in Google Search Console. These changes prepare indexing; they do not submit or publish the site automatically.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and publishes pushes to `main`. The Astro configuration automatically infers the repository subpath when GitHub Actions builds a project site. In repository settings, select **GitHub Actions** as the Pages source.

Set `SITE_URL` only when publishing under a custom domain. `PUBLIC_BASE_PATH` can override the inferred path if a nonstandard Pages setup needs it.

## Design references

The approved interactive mock and color exploration are preserved in `design/mockups/`. The current identity uses a compact icon navigation rail, screen-sized sections, Portuguese/English/Spanish controls, and light/dark themes. The dark palette combines black, white, and terminal green (#00FF85); the light palette uses black text and a Deep Sky Blue (#00BFFF) accent. A native animated interference field from `widgets/campo-de-interferencia.html` runs behind the page, with no widget titles or controls. The homepage résumé is stored at `public/resume-joao-vaz.pdf`.
