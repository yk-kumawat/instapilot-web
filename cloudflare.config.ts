import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "app",
    entrypoint: "./src/worker.ts",
    compatibilityDate: "2026-12-19",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      API: bindings.worker({ worker: "instapilot-api" }),
      BETTER_AUTH_URL: bindings.text(
        "https://instapilot-api.instapilot.workers.dev"
      ),
    },
  }),
}); 
