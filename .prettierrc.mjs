/** @type {import("prettier").Config} */
export default {
	useTabs: true,
	singleQuote: false,
	// prettier-plugin-tailwindcss는 반드시 플러그인 목록 맨 마지막에 둔다
	plugins: ["prettier-plugin-astro", "prettier-plugin-tailwindcss"],
	tailwindConfig: "./tailwind.config.cjs",
	overrides: [
		{
			files: "*.astro",
			options: {
				parser: "astro",
			},
		},
	],
};
