/**
 * Static prerendering (SSG). Runs after the client build:
 *   1. imports the SSR bundle (dist-ssr/entry-server.js)
 *   2. renders every route in `prerenderPaths` to HTML, with its own <head>
 *   3. writes dist/<route>.html (served by Vercel `cleanUrls`) + 404.html
 *   4. adds modulepreload hints for each page's JS chunk and preloads fonts
 *   5. regenerates sitemap.xml from the real route list
 *
 * Visitors get fully-formed HTML instantly (fast FCP/LCP, works without JS,
 * perfect for SEO and link previews); React then hydrates it.
 */
import { existsSync, readdirSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SITE_URL = "https://www.masiraconsultingltd.com";

export async function prerender({ root = process.cwd(), dist = "dist", ssrDist = "dist-ssr" } = {}) {
  const distDir = path.resolve(root, dist);
  const ssrDir = path.resolve(root, ssrDist);
  const started = Date.now();

  const template = await readFile(path.join(distDir, "index.html"), "utf8");
  const manifest = JSON.parse(await readFile(path.join(distDir, ".vite/manifest.json"), "utf8"));
  const { render, prerenderPaths, articles } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

  // Fonts used above the fold — preload so text renders in the brand face first time.
  const assets = readdirSync(path.join(distDir, "assets"));
  const fontPreloads = [/^geist-latin-wght-normal-.*\.woff2$/, /^instrument-serif-latin-400-italic-.*\.woff2$/]
    .map((re) => assets.find((f) => re.test(f)))
    .filter(Boolean)
    .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`);

  const entry = Object.values(manifest).find((c) => c.isEntry);
  const alreadyLoaded = new Set([entry.file, ...(entry.imports ?? []).map((k) => manifest[k].file)]);

  /** JS files a page needs (its chunk + shared chunks), minus what the entry already loads. */
  const chunksFor = (source) => {
    const files = new Set();
    const visit = (key) => {
      const chunk = manifest[key];
      if (!chunk || files.has(chunk.file)) return;
      files.add(chunk.file);
      (chunk.imports ?? []).forEach(visit);
    };
    visit(source);
    return [...files].filter((f) => !alreadyLoaded.has(f));
  };

  for (const url of prerenderPaths) {
    const { html, head, sources } = await render(url);
    const preloads = [
      ...fontPreloads,
      ...sources.flatMap(chunksFor).map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`),
    ];

    const page = template
      .replace(/<!--default-head-->[\s\S]*?<!--\/default-head-->/, "")
      .replace("<!--app-head-->", [head, ...preloads].join("\n    "))
      .replace("<!--app-html-->", html);

    const file = url === "/" ? "index.html" : url === "/404" ? "404.html" : `${url.slice(1)}.html`;
    const out = path.join(distDir, file);
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, page);
  }

  // Sitemap from the real route list (articles carry their publish date).
  const today = new Date().toISOString().slice(0, 10);
  const lastmod = new Map(articles.map((a) => [`/blog/${a.id}`, a.date]));
  const priority = (u) => (u === "/" ? "1.0" : u === "/services" ? "0.9" : u.startsWith("/blog/") ? "0.7" : "0.8");
  const urls = prerenderPaths
    .filter((u) => !["/admin", "/404"].includes(u))
    .map(
      (u) =>
        `  <url>\n    <loc>${SITE_URL}${u === "/" ? "/" : u}</loc>\n    <lastmod>${lastmod.get(u) ?? today}</lastmod>\n    <priority>${priority(u)}</priority>\n  </url>`,
    );
  await writeFile(
    path.join(distDir, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
  );

  if (existsSync(ssrDir)) await rm(ssrDir, { recursive: true, force: true });
  console.log(`\n✓ prerendered ${prerenderPaths.length} pages + sitemap in ${Date.now() - started}ms`);
}

// Allow `node scripts/prerender.mjs` after a manual SSR build.
if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  await prerender();
}
