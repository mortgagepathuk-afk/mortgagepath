# MortgagePath — Content Map

This folder is the **single source of truth** for all marketing and educational copy on the site.

## When updating copy

Edit the file that owns the relevant copy. The React components AND the
build-time prerender script (`scripts/prerender.js`) both import from these
files, so each change is reflected on the live site and in the static HTML
that search engines index.

| File | What it owns |
|------|--------------|
| `site.js` | Per-route SEO meta (title, description, h1, intro), homepage section snippets, the FAQ list, all three legal pages (Privacy / Cookies / Terms), and shared brand/nav/footer/compliance copy. |
| `ftb-guide.js` | The full body of the First-Time Buyer Guide — all 15 sections (intros, paragraphs, bullet points, sub-items, affiliate placeholders). |
| `remortgage-guide.js` | The full body of the Remortgage Guide — all 8 sections. |

## Why CommonJS (`module.exports`)?

These files are imported by **two consumers**:

1. The React app (via webpack — handles CommonJS transparently).
2. The Node-based prerender script in `scripts/prerender.js` (`require()`).

CommonJS works in both contexts without any transpile step. Do not switch to
ESM in these files unless you also update the prerender script.

## How prerender works

After `yarn build`, the `craco build` step produces the React bundle, then
`node scripts/prerender.js` reads this content map and writes a static
`build/<route>/index.html` for every route, with:

- A route-specific `<title>`, meta description, canonical URL, Open Graph + Twitter Card tags.
- The full body content baked into `<div id="root">` as semantic HTML (headings, paragraphs, lists, definition lists for sub-items).
- Same `<noscript>` brand intro for non-JS crawlers.

When a user opens the site, React's `createRoot` replaces the prerendered
content inside `#root` with the interactive app — so users still get the
full SPA experience while crawlers get full HTML on first paint.

## Adding a new page

1. Add a new entry under `PAGES` in `site.js` with `title`, `description`, `h1`, `intro`, and optional `sections` array.
2. Create the React page component that imports its copy from `site.js`.
3. Add the route to `App.js`.
4. Add the route to `public/sitemap.xml`.
5. Run `yarn build` — the prerender script picks the new route up automatically from the `PAGES` object.
