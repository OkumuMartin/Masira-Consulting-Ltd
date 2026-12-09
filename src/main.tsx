import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import { preloadRoute } from "./routes";
import "./index.css";

const container = document.getElementById("root")!;

const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

// Load the current page's code first so hydration finds it ready (no flash).
preloadRoute(window.location.pathname).then(() => {
  if (container.firstElementChild) hydrateRoot(container, app);
  else createRoot(container).render(app);
});

// Intent-based prefetch: when a visitor hovers/focuses/touches an internal
// link, fetch that page's code so the click feels instant.
const prefetch = (event: Event) => {
  const link = (event.target as Element | null)?.closest?.("a[href^='/']");
  if (link) void preloadRoute(new URL((link as HTMLAnchorElement).href).pathname);
};
for (const type of ["pointerover", "focusin", "touchstart"]) {
  document.addEventListener(type, prefetch, { passive: true, capture: true });
}
