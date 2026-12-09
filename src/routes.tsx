import { matchRoutes, type RouteObject } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { lazyPage, type PageComponent } from "@/lib/lazy-page";

const Home = lazyPage(() => import("./pages/Index"), "src/pages/Index.tsx");
const About = lazyPage(() => import("./pages/About"), "src/pages/About.tsx");
const Services = lazyPage(() => import("./pages/Services"), "src/pages/Services.tsx");
const Blog = lazyPage(() => import("./pages/Blog"), "src/pages/Blog.tsx");
const Article = lazyPage(() => import("./pages/Article"), "src/pages/Article.tsx");
const Contact = lazyPage(() => import("./pages/Contact"), "src/pages/Contact.tsx");
const Payment = lazyPage(() => import("./pages/Payment"), "src/pages/Payment.tsx");
const Admin = lazyPage(() => import("./pages/Admin"), "src/pages/Admin.tsx");
const NotFound = lazyPage(() => import("./pages/NotFound"), "src/pages/NotFound.tsx");

export const routes: RouteObject[] = [
  { path: "/admin", element: <Admin /> },
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "services", element: <Services /> },
      { path: "blog", element: <Blog /> },
      { path: "blog/:slug", element: <Article /> },
      { path: "contact", element: <Contact /> },
      { path: "payment", element: <Payment /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];

/** Page components that render for a URL (normally exactly one). */
export function pagesFor(pathname: string): PageComponent[] {
  return (matchRoutes(routes, pathname) ?? [])
    .map((m) => (m.route.element as { type?: unknown } | undefined)?.type)
    .filter((t): t is PageComponent => typeof t === "function" && "preload" in t);
}

export const preloadRoute = (pathname: string) => Promise.all(pagesFor(pathname).map((p) => p.preload()));
