#!/usr/bin/env node
/* eslint-disable no-console */
/**
 * MortgagePath build-time prerender.
 * Runs after `craco build`. Reads /src/content/site.js (CommonJS) which holds
 * the single source of truth for marketing & educational copy, then writes a
 * per-route build/<route>/index.html with the full visible content baked into
 * the HTML source so search engines and link-preview crawlers can index it.
 *
 * On the client, React/createRoot replaces the prerendered #root content with
 * the interactive app — users still get the full SPA experience.
 */
const fs = require("fs");
const path = require("path");

const buildDir = path.join(__dirname, "..", "build");
const tplPath = path.join(buildDir, "index.html");

const { SHARED, PAGES, FAQS, LEGAL, FTB_SECTIONS, REMO_SECTIONS, BASE_URL } =
  require(path.join(__dirname, "..", "src", "content", "site.js"));

// ---------- HTML helpers ----------
const esc = (s) =>
  String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const headerHtml = () => `
<header class="mp-prerender-header">
  <nav aria-label="Primary">
    <a href="/" class="brand">${esc(SHARED.brand)}</a>
    <ul>${SHARED.nav.map((n) => `<li><a href="${esc(n.to)}">${esc(n.label)}</a></li>`).join("")}</ul>
  </nav>
  <p class="banner">${esc(SHARED.educationalBanner)}</p>
</header>`;

const footerHtml = () => `
<footer class="mp-prerender-footer">
  <p class="compliance"><strong>Important.</strong> ${esc(SHARED.complianceStatement)}</p>
  <nav aria-label="Legal"><ul>${SHARED.footerLegal.map((l) => `<li><a href="${esc(l.to)}">${esc(l.label)}</a></li>`).join("")}</ul></nav>
  <p class="commission">${esc(SHARED.commission)}</p>
</footer>`;

const sectionHtml = (s) => {
  const head = s.h ? `<h2 id="${esc(s.id || "")}">${esc(s.h)}</h2>` : "";
  const intro = s.intro ? `<p>${esc(s.intro)}</p>` : "";
  const body = s.body ? `<p>${esc(s.body)}</p>` : "";
  const paragraphs = (s.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("");
  const bullets = s.bullets ? `<ul>${s.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : "";
  const items = s.items
    ? `<dl>${s.items.map((it) => `<dt>${esc(it.h)}</dt><dd>${esc(it.b)}</dd>`).join("")}</dl>`
    : "";
  const affiliate = s.affiliate
    ? `<aside class="affiliate"><strong>Partner — affiliate link.</strong> ${esc(s.affiliate.title)}. ${esc(s.affiliate.desc)}</aside>`
    : "";
  return `<section>${head}${intro}${body}${paragraphs}${bullets}${items}${affiliate}</section>`;
};

// ---------- Per-route content builders ----------
const buildRouteContent = (route, meta) => {
  let inner = `<h1>${esc(meta.h1)}</h1>`;
  if (meta.intro) inner += `<p class="lede">${esc(meta.intro)}</p>`;

  if (route === "/faqs") {
    inner += `<section><h2>Frequently asked questions</h2><dl>${FAQS.map(
      (f) => `<dt>${esc(f.q)}</dt><dd>${esc(f.a)}</dd>`
    ).join("")}</dl></section>`;
  } else if (route === "/first-time-buyer-guide") {
    inner += FTB_SECTIONS.map(sectionHtml).join("");
  } else if (route === "/remortgage-guide") {
    inner += REMO_SECTIONS.map(sectionHtml).join("");
  } else if (["/privacy", "/cookies", "/terms"].includes(route)) {
    const slug = route.replace("/", "");
    const c = LEGAL[slug];
    if (c) {
      inner += `<p>${esc(c.intro)}</p>`;
      inner += c.sections.map((s) => `<section><h2>${esc(s.h)}</h2><p>${esc(s.b)}</p></section>`).join("");
    }
  } else if (Array.isArray(meta.sections)) {
    inner += meta.sections.map(sectionHtml).join("");
  }
  return inner;
};

// ---------- Structured data (JSON-LD) ----------
const BUILD_ISO = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
const GUIDE_PUBLISHED = "2026-02-15"; // initial publish date for the guides

const orgRef = {
  "@type": "Organization",
  name: SHARED.brand,
  url: BASE_URL,
};

const buildJsonLd = (route, meta, url) => {
  const blocks = [];

  if (["/first-time-buyer-guide", "/remortgage-guide"].includes(route)) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: meta.h1,
      description: meta.description,
      datePublished: GUIDE_PUBLISHED,
      dateModified: BUILD_ISO,
      author: orgRef,
      publisher: orgRef,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      inLanguage: "en-GB",
    });
  }

  if (route === "/faqs") {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  if (route === "/") {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SHARED.brand,
      url: BASE_URL,
      inLanguage: "en-GB",
    });
  }

  return blocks
    .map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`)
    .join("");
};

// ---------- HTML transform ----------
const template = fs.readFileSync(tplPath, "utf8");

const buildHtmlFor = (route, meta) => {
  const url = `${BASE_URL}${route === "/" ? "/" : route}`;
  const title = esc(meta.title);
  const description = esc(meta.description);
  const ogType = ["/first-time-buyer-guide", "/remortgage-guide"].includes(route) ? "article" : "website";

  let html = template;

  // Title + meta description
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);
  html = html.replace(
    /<meta name="description"[^>]*>/i,
    `<meta name="description" content="${description}">`
  );
  // Canonical (replace or insert)
  if (/<link rel="canonical"[^>]*>/i.test(html)) {
    html = html.replace(/<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${esc(url)}">`);
  } else {
    html = html.replace(/<\/title>/i, `</title><link rel="canonical" href="${esc(url)}">`);
  }
  // Open Graph / Twitter
  const ogReplace = (prop, value) => {
    const re = new RegExp(`<meta\\s+property="${prop}"[^>]*>`, "i");
    const tag = `<meta property="${prop}" content="${esc(value)}">`;
    html = re.test(html) ? html.replace(re, tag) : html.replace(/<\/title>/i, `</title>${tag}`);
  };
  const twReplace = (name, value) => {
    const re = new RegExp(`<meta\\s+name="${name}"[^>]*>`, "i");
    const tag = `<meta name="${name}" content="${esc(value)}">`;
    html = re.test(html) ? html.replace(re, tag) : html.replace(/<\/title>/i, `</title>${tag}`);
  };
  ogReplace("og:type", ogType);
  ogReplace("og:title", meta.title);
  ogReplace("og:description", meta.description);
  ogReplace("og:url", url);
  twReplace("twitter:title", meta.title);
  twReplace("twitter:description", meta.description);

  // Inject JSON-LD structured data (Article / FAQPage / WebSite) before </head>.
  const jsonLd = buildJsonLd(route, meta, url);
  if (jsonLd) html = html.replace("</head>", `${jsonLd}</head>`);

  // Inject prerendered content into #root so it's in the raw HTML source.
  // React/createRoot will replace this on mount.
  const content = `<div class="mp-prerender">${headerHtml()}<main>${buildRouteContent(route, meta)}</main>${footerHtml()}</div>`;
  html = html.replace('<div id="root"></div>', `<div id="root">${content}</div>`);

  return html;
};

// ---------- Write per-route files ----------
const routes = Object.keys(PAGES);
let count = 0;
for (const route of routes) {
  const meta = PAGES[route];
  const html = buildHtmlFor(route, meta);
  // Write to both build/<route>/index.html (directory style) AND build/<route>.html
  // (extension style) — different hosts honour different conventions.
  if (route === "/") {
    fs.writeFileSync(path.join(buildDir, "index.html"), html);
    console.log(`[prerender] wrote index.html  (${html.length} bytes)`);
  } else {
    const clean = route.replace(/^\//, "");
    const dirOut = path.join(buildDir, clean, "index.html");
    const flatOut = path.join(buildDir, `${clean}.html`);
    fs.mkdirSync(path.dirname(dirOut), { recursive: true });
    fs.writeFileSync(dirOut, html);
    fs.writeFileSync(flatOut, html);
    console.log(`[prerender] wrote ${clean}/index.html + ${clean}.html  (${html.length} bytes)`);
  }
  count += 1;
}
console.log(`[prerender] done — ${count} routes prerendered.`);
