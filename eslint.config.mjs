import { defineConfig, globalIgnores } from "eslint/config";
import { coreConfig } from "@letumfalx/eslint-config";
import globals from "globals";
import eslintReact from "@eslint-react/eslint-plugin";
import reactHooks from "eslint-plugin-react-hooks";

export default defineConfig([
  globalIgnores(["**/.turbo/**", "**/dist/**", "node_modules"]),
  ...coreConfig({
    allowDefaultProjectPaths: [
      "packages/bun-serve-socketio/tsdown.config.ts",
      "packages/bun-serve-static/tsdown.config.ts",
    ],
    ts: "strictTypeChecked",
    tsconfigRootDir: import.meta.dirname,
  }),
  {
    rules: {
      "sort-keys": 0,
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          prefer: "type-imports",
          fixStyle: "inline-type-imports",
        },
      ],
      "@typescript-eslint/no-import-type-side-effects": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_\\$",
          varsIgnorePattern: "^_\\$",
        },
      ],
    },
  },
  {
    files: ["internal/manual-test/src/**/*.{ts,tsx}"],
    extends: [
      eslintReact.configs["recommended-typescript"],
      eslintReact.configs["disable-conflict-eslint-plugin-react-hooks"],
      reactHooks.configs.flat.recommended,
    ],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      "@eslint-react/set-state-in-effect": "off",
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/preserve-manual-memoization": "off",
      "react-hooks/immutability": "off",
      "react-hooks/refs": "off",
    },
  },
]);
