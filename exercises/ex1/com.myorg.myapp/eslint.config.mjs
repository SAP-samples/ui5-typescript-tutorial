import eslint from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
	{
		ignores: ["dist/", "coverage/", "**/*.gen.d.ts", "**/*.js", "**/*.mjs"]
	},
	eslint.configs.recommended,
	tseslint.configs.recommendedTypeChecked,
	{
		languageOptions: {
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname
			}
		},
		rules: {
			// report unused variables as warning only (during development they are common)
			"@typescript-eslint/no-unused-vars": "warn"
		}
	}
);
