import { lazy, type ComponentType } from "react";

export type PageComponent = ComponentType & {
  preload: () => Promise<void>;
  /** Source path, used by the prerenderer to emit <link rel="modulepreload">. */
  source: string;
};

/**
 * React.lazy with an explicit preload(). Once loaded, the page renders
 * synchronously — which lets us (a) server-render every page at build time and
 * (b) hydrate the prerendered HTML without a Suspense flash, by awaiting
 * preload() for the current route before calling hydrateRoot().
 */
export function lazyPage(factory: () => Promise<{ default: ComponentType }>, source: string): PageComponent {
  let Loaded: ComponentType | null = null;
  let pending: Promise<void> | null = null;

  const preload = () =>
    (pending ??= factory().then((m) => {
      Loaded = m.default;
    }));

  const Lazy = lazy(() => preload().then(() => ({ default: Loaded as ComponentType })));

  const Page = () => (Loaded ? <Loaded /> : <Lazy />);
  Page.preload = preload;
  Page.source = source;
  return Page as PageComponent;
}
