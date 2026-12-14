import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const config = [
  {
    ignores: [
      ".next/**",
      ".next-*/**",
      "node_modules/**",
      "artifacts/**",
      "next-env.d.ts",
      // Vendored Liquid Glass UI registry copy: kept verbatim per upstream guidance.
      "src/components/liquid-glass/**",
      // Node-only browser test scripts.
      "tests/**"
    ]
  },
  ...compat.extends("next/core-web-vitals", "next/typescript")
];

export default config;
