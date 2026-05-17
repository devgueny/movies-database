import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tailwind from "eslint-plugin-tailwindcss";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default defineConfig([
  // 1. Base JS Recommended rules
  js.configs.recommended,

  // 2. Next.js Configurations (Vitals & TypeScript)
  ...nextVitals,
  ...nextTs,

  // 3. Tailwind CSS Support
  ...tailwind.configs["flat/recommended"],

  // 4. Prettier Integration
  {
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      "prettier/prettier": "error",
    },
  },

  // 5. Global Ignores (Overrides)
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),

  // 6. Prettier Config (Must be last to disable conflicting rules)
  prettierConfig,
]);
