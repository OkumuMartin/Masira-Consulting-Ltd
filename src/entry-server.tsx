import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import App from "./App";
import { pagesFor, preloadRoute } from "./routes";
import { articles } from "./data/articles";

/** Every URL that is rendered to static HTML at build time. */
export const prerenderPaths = [
  "/",
  "/about",
  "/services",
  "/blog",
  ...articles.map((a) => `/blog/${a.id}`),
  "/contact",
  "/payment",
  "/admin",
  "/404",
];

export { articles };

/** Renders one URL to HTML for the build-time prerenderer (scripts/prerender.mjs). */
export async function render(url: string) {
  await preloadRoute(url);
  const helmetContext: { helmet?: HelmetServerState } = {};

  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  );

  const h = helmetContext.helmet!;
  const head = [h.title, h.priority, h.meta, h.link, h.script].map((part) => part.toString()).join("\n    ");

  return { html, head, sources: pagesFor(url).map((p) => p.source) };
}
