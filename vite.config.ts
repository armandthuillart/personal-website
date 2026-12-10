import { defineConfig } from "vite-plus";

process.env.TSRS_LINT_RUN_EXTERNAL_CODE = "1";

export default defineConfig({
  fmt: {
    astro: true,
    sortImports: false,
    sortPackageJson: { sortScripts: true },
    sortTailwindcss: true,
  },
  lint: {
    jsPlugins: [
      "eslint-plugin-astro",
      "eslint-plugin-perfectionist",
      "eslint-plugin-tailwindcss",
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
    options: {
      denyWarnings: false,
      reportUnusedDisableDirectives: "error",
      respectEslintDisableDirectives: false,
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      "astro/missing-client-only-directive-value": "error",
      "astro/no-conflict-set-directives": "error",
      "astro/no-deprecated-astro-canonicalurl": "error",
      "astro/no-deprecated-astro-fetchcontent": "error",
      "astro/no-deprecated-astro-resolve": "error",
      "astro/no-deprecated-getentrybyslug": "error",
      "astro/no-exports-from-components": "error",
      "astro/no-prerender-export-outside-pages": "error",
      "astro/no-unused-define-vars-in-style": "error",
      "perfectionist/sort-imports": "error",
      "perfectionist/sort-jsx-props": "error",
      "perfectionist/sort-named-imports": "error",
      "perfectionist/sort-objects": "error",
      "perfectionist/sort-union-types": "error",
      "tailwindcss/enforces-canonical-classname": "warn",
      "tailwindcss/enforces-negative-arbitrary-values": "warn",
      "tailwindcss/enforces-shorthand": "warn",
      "tailwindcss/important-modifier-suffix": "warn",
      "tailwindcss/no-contradicting-classname": "error",
      "tailwindcss/no-custom-classname": "warn",
      "tailwindcss/no-unnecessary-arbitrary-value": "warn",
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    settings: {
      perfectionist: {
        order: "asc",
        type: "natural",
      },
      tailwindcss: {
        cssConfigPath: "src/styles/global.css",
      },
    },
  },
  resolve: {
    tsconfigPaths: true,
  },
  staged: {
    "*": "vp check --fix",
  },
});
