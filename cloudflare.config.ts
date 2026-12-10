import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    compatibilityDate: "2026-12-10",
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    name: "personal-website",
  },
});
