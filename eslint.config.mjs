import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import eslintPluginAstro from "eslint-plugin-astro";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
	globalIgnores(["dist/", ".astro/", "node_modules/", "public/"]),
	js.configs.recommended,
	tseslint.configs.recommended,
	eslintPluginAstro.configs.recommended,
	{
		// Biome의 import 자동 정렬을 대신한다
		plugins: {
			"simple-import-sort": simpleImportSort,
		},
		rules: {
			"simple-import-sort/imports": [
				"error",
				// 묶음 사이에 빈 줄을 넣지 않도록 한 묶음으로 둔다
				{ groups: [["^\\u0000", "^node:", "^@?\\w", "^", "^\\."]] },
			],
			"simple-import-sort/exports": "error",
		},
	},
	{
		// 타입만 가져올 때는 import type을 쓴다 (Biome처럼 .astro는 제외)
		files: ["**/*.ts"],
		rules: {
			"@typescript-eslint/consistent-type-imports": "error",
		},
	},
	{
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
		// Biome에서 쓰던 규칙 중 ESLint에 대응되는 것을 그대로 옮겼다
		rules: {
			"no-param-reassign": "error",
			"default-param-last": "error",
			"one-var": ["error", "never"],
			"no-else-return": "error",
			"@typescript-eslint/prefer-enum-initializers": "error",
			"@typescript-eslint/no-inferrable-types": "error",
			// Biome처럼 이름이 _로 시작하는 변수·인자는 일부러 안 쓰는 것으로 본다
			"@typescript-eslint/no-unused-vars": [
				"error",
				{
					argsIgnorePattern: "^_",
					varsIgnorePattern: "^_",
					caughtErrorsIgnorePattern: "^_",
				},
			],
		},
	},
	{
		// Astro가 만드는 env.d.ts는 /// <reference ... /> 한 줄이 꼭 필요하다
		files: ["**/*.d.ts"],
		rules: {
			"@typescript-eslint/triple-slash-reference": "off",
		},
	},
	{
		// ImageMetadata 같은 타입 이름을 no-undef가 못 알아보므로 TypeScript에 맡긴다
		files: ["**/*.astro", "**/*.ts"],
		rules: {
			"no-undef": "off",
		},
	},
]);
