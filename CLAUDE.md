# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Marketing/portfolio site for Enchen Creative Hub, a Kampala-based architectural and interior design studio (canonical URL `https://www.enchencreative.com`). SvelteKit 2 + Svelte 5 + TypeScript, deployed with `@sveltejs/adapter-auto`.

## Commands

pnpm is the package manager (`pnpm-lock.yaml`; a stale `package-lock.json` also exists).

```sh
pnpm dev      # Vite dev server
pnpm build    # production build
pnpm preview  # serve the production build
pnpm check    # svelte-kit sync + svelte-check (type-check); run after changes
```

There is no test runner and no linter/formatter configured. `pnpm check` is the only verification step.

## Architecture

- **Routes** (`src/routes/`): `/`, `/about`, `/services`, `/portfolio`, `/portfolio/[slug]`, `/testimonials`, `/contact`, plus `POST /api/contact`. Route pages are thin: they mostly compose section components from `src/lib/components/` (e.g. `+page.svelte` for home is just a list of `Home*` components).
- **Root layout** (`src/routes/+layout.svelte`) owns global concerns: SEO (see below), the `VideoLoader` intro, the page-transition curtain (`onNavigate` holds navigation 450 ms for the cover animation), Lenis smooth scroll, and the `.reveal` scroll-reveal `IntersectionObserver` (re-run after every navigation).
- **Portfolio data**: each project is a JSON file in `src/lib/projects/`, typed by `src/lib/types/project.ts` (`content` is an array of `text` / `image` / `video` / `columns` blocks). Projects are only live if imported and listed in the `projects` array in `src/lib/projects/index.ts`; hiding a project is done by commenting it out there. `text` block `body` is raw HTML rendered with `{@html}`. `/portfolio/[slug]` is prerendered from that array via `entries()`. The home hero slideshow picks featured projects by slug in `src/routes/+page.svelte` (missing slugs are silently skipped).
- **Contact form**: `ContactMain.svelte` and `HomeContact.svelte` POST JSON to `/api/contact` (`source` is `'contact-page'` or `'homepage'`). The handler validates/truncates fields and sends an HTML email via nodemailer in `src/lib/server/mailer.ts`, which reads `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_EMAIL_TO`, `CONTACT_EMAIL_FROM` from `$env/static/private`. These must exist in `.env` (gitignored) or `pnpm check`/`build` will fail.
- **Animation**: GSAP (with ScrollTrigger + SplitText) is lazy-loaded once through `loadGsap()` in `src/lib/utils/useGsap.ts`; use `useGsap(setup)` in components (setup may return a cleanup). Shared effects live in `src/lib/animations/anims.ts`. Lenis is driven by the GSAP ticker; components that need to scroll programmatically get the instance via `getLenisInstance()` from `src/lib/lenis.ts`.
- **SEO**: per-page title/description/image come from each route's `+page.ts` `load` as `seo` (type `Seo` in `src/lib/seo.ts`); the root layout renders `<title>`, meta, Open Graph and JSON-LD (business, website, breadcrumb, plus per-project `CreativeWork`). Don't add `<title>` in pages. `/sitemap.xml` is a prerendered endpoint built from the live project list; add new top-level routes to `staticPaths` there. `static/robots.txt` and `static/humans.txt` are hand-maintained.

## Conventions

- `runes: true` is forced for all non-`node_modules` `.svelte` files (`svelte.config.js`). Use `$state`, `$derived`, `$props`, `$effect`, `onclick={...}`, `{@render children()}`; no `export let`, `$:`, `on:` directives, or `<slot />`.
- Styling: global CSS in `src/app.css`, which imports partials from `src/css/` (`_vars.css` holds design tokens: colors, white/black alpha scales, typography, spacing like `--space-*`, `--text-*`, `--font-heading`). Components also use their own scoped `<style>` blocks. Use the existing CSS variables rather than hardcoded values. Brand accent is `--accent` (#c42280).
- Fonts: headings use `--font-heading` ("Enchen Heading" in `_vars.css`: local Century Gothic if installed, else self-hosted Jost from `static/fonts/`); DM Sans for body (loaded in `src/app.html`).
- Add `class="reveal"` to elements that should fade in on scroll; the layout observer adds `.visible`.
- Responsive breakpoints are roughly 1024px (64rem) and 640px.
