import js from "@eslint/js";

export default [
  {
    ignores: ["node_modules/**", "coverage/**", "dist/**"],
  },
  js.configs.recommended,
  {
    files: ["app.js"],
    languageOptions: {
      globals: {
        document: "readonly",
      },
    },
  },
];
