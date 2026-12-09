import { lazy, Suspense, useEffect, useState } from "react";
import { useRoutes } from "react-router-dom";
import { routes } from "./routes";

// Toasts only ever appear after a user action, so the toast library is
// fetched after the page is interactive instead of in the critical bundle.
const Toaster = lazy(() => import("@/components/ui/sonner").then((m) => ({ default: m.Toaster })));

function DeferredToaster() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 1500);
    return () => window.clearTimeout(id);
  }, []);
  return ready ? (
    <Suspense fallback={null}>
      <Toaster />
    </Suspense>
  ) : null;
}

const App = () => (
  <>
    <Suspense fallback={<div className="min-h-screen" />}>{useRoutes(routes)}</Suspense>
    <DeferredToaster />
  </>
);

export default App;
