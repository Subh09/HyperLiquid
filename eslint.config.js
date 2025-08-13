import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Relax TypeScript strictness for faster iteration
      "@typescript-eslint/no-explicit-any": "off",
      // Prefer const should not block CI
      "prefer-const": ["warn", { destructuring: "all" }],
      // Hook deps can be noisy in complex components; warn instead
      "react-hooks/exhaustive-deps": "warn",
      // Allow plain <img> usage in this project
      "@next/next/no-img-element": "off",
      // Unused vars as warnings so dev can clean up gradually
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
    },
  },
];

export default eslintConfig;
