import { build, defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

/**
 * After the client build, build the SSR bundle and prerender every route to
 * static HTML (see scripts/prerender.mjs). Hooked into `vite build` itself so
 * it runs whatever build command the host is configured with.
 */
function prerenderPlugin(): Plugin {
  let isSsr = false;
  let mode = "production";
  return {
    name: "masira:prerender",
    apply: "build",
    configResolved(config) {
      isSsr = !!config.build.ssr;
      mode = config.mode;
    },
    async closeBundle() {
      if (isSsr || process.env.SKIP_PRERENDER) return;
      await build({
        mode,
        logLevel: "warn",
        build: { ssr: "src/entry-server.tsx", outDir: "dist-ssr", emptyOutDir: true, copyPublicDir: false },
      });
      // @ts-expect-error — plain ESM script without type declarations
      const { prerender } = await import("./scripts/prerender.mjs");
      await prerender({ root: __dirname });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), prerenderPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssr: {
    // CommonJS package: bundle it into the SSR build so Node ESM can import it.
    noExternal: ["react-helmet-async"],
  },
  build: {
    target: "es2020",
    manifest: !isSsrBuild,
    // Images under this size are inlined as data URIs (saves a request).
    assetsInlineLimit: 4096,
    rollupOptions: isSsrBuild
      ? undefined
      : {
          output: {
            // Merge tiny shared chunks (icons, helpers) to avoid request waterfalls.
            experimentalMinChunkSize: 8_000,
            // Long-lived vendor chunk: unchanged across content deploys, so
            // returning visitors keep it in cache.
            manualChunks: {
              react: ["react", "react-dom", "react-router-dom", "react-helmet-async"],
            },
          },
        },
  },
}));
