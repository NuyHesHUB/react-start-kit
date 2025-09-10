# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

- ✅프레임워크 : React  ^18.3.1
- ✅빌드 툴 : vite ^5.3.10
- ✅런타임 : Node.js v20.11.1
- ✅패키지관리 : NPM v10.2.4

## 라이브러리 버전 및 테스트

1. tanstack/react-query ^5.85.9 ✅테스트 완료
2. axios ^1.11.0 ✅테스트 완료
3. react-router-dom ^7.8.2 ✅테스트 완료
4. dayjs ^1.11.18 ✅테스트 완료
5. chart.js ^4.5.0 & react-chartjs-2 ^5.2.0 ✅테스트 완료
6. react-hook-form ^7.62.0 ✅테스트 완료
7. sass ^1.92.0 ✅테스트 완료
8. zustand ^5.0.8 ✅테스트 완료

---

## ESLint configuration

```js
export default [
	{ ignores: ["dist", "build", "node_modules"] },
	{
		files: ["**/*.{ts,tsx}"],
		plugins: {
			"react-hooks": reactHooks,
			"react-refresh": reactRefresh,
			"react": reactPlugin,
			"@typescript-eslint": typescriptPlugin,
			"import": importPlugin,
		},
		languageOptions: {
			parser: typescriptParser,
			parserOptions: {
				project: "./tsconfig.json",
				projectService: true,
				tsconfigRootDir: import.meta.dirname,
			},
			ecmaVersion: 2020,
			sourceType: "module",
			globals: {
				...globals.browser,
				...globals.node,
				RouteObjectWithPath: "readonly",
				SortType: "readonly",
				YesOrNo: "readonly",
			}
		},
		settings: {
			react: {
				version: "detect",
			},
			"import/resolver": {
                typescript: {
                    alwaysTryTypes: true,
                    project: "./tsconfig.app.json",
                },
                node: {
                    extensions: [".js", ".jsx", ".ts", ".tsx"]
                }
            },
            "import/parsers": {
                "@typescript-eslint/parser": [".ts", ".tsx"]
            }
		},
		rules: {
			...js.configs.recommended.rules,
			...reactPlugin.configs.recommended.rules,
			...reactHooks.configs.recommended.rules,
			"react/react-in-jsx-scope": "off", 
			"react-hooks/rules-of-hooks": "error",
			"react-hooks/exhaustive-deps": "warn",
			"react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
			"indent": ["error", "tab", {
				"SwitchCase": 1,
				"ignoredNodes": ["TemplateLiteral"],
			}],
			"semi": ["warn", "always"],
			"quotes": ["warn", "single", { "allowTemplateLiterals": true }],
			"jsx-quotes": ["warn", "prefer-single"],
			"quote-props": ["warn", "as-needed"],
			"object-curly-spacing": ["error", "always"],
			"object-property-newline": "off",
			"no-unused-vars": "off",
			"no-tabs": "off", 
			"import/order": ["error", {
                "alphabetize": { "order": "asc", "caseInsensitive": true },
                "groups": [
					"object",
                    "builtin",
                    "external",
                    "internal",
                    "unknown"
                ],
                "newlines-between": "never",
                "pathGroups": [
                    {
                        "pattern": "@/**",
                        "group": "internal",
                        "position": "before"
                    }
                ],
                "pathGroupsExcludedImportTypes": ["builtin"]
            }]
		}
	}
];
```

## Vite configuration

```js
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import react from '@vitejs/plugin-react-swc';
import dotenv from 'dotenv';
import { defineConfig, loadEnv } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig(( { mode } ) => {
	const envPath = resolve(new URL(import.meta.url).pathname, `.env.${mode}`);
	dotenv.config({ path: envPath });
	const env = loadEnv(mode, process.cwd(), 'VITE_');
	return {
    	plugins: [react()],
		server: {
			port: 8080,
			proxy: {
				'/api': {
					target: env.VITE_APP_SERVER,
					changeOrigin: true,
				}
			}
		},
		resolve: {
			alias: [
				{ find: '@', replacement: resolve(__dirname, './src') }
			]
		}
	};
});
```

## TypeScript configuration

```json
// 📄tsconfig.json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}

// 📄tsconfig.app.json
{
	"compilerOptions": {
		"tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
		"target": "ES2022",
		"useDefineForClassFields": true,
		"lib": [
			"ES2022",
			"DOM",
			"DOM.Iterable"
		],
		"module": "ESNext",
		"skipLibCheck": true,
		/* path mapping */
		"baseUrl": ".",
		"paths": {
			"@/*": [
				"src/*"
			]
		},
		/* Bundler mode */
		"moduleResolution": "bundler",
		"allowImportingTsExtensions": true,
		"verbatimModuleSyntax": true,
		"moduleDetection": "force",
		"noEmit": true,
		"jsx": "react-jsx",
		/* Linting */
		"strict": true,
		"noUnusedLocals": true,
		"noUnusedParameters": true,
		"erasableSyntaxOnly": true,
		"noFallthroughCasesInSwitch": true,
		"noUncheckedSideEffectImports": true,
	},
	"include": [
		"src",
		"src/**/*.ts",
    	"src/**/*.tsx",
		"vite-env.d.ts",
		"src/@declare"
	]
}

// 📄tsconfig.node.json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "ES2023",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true
  },
  "include": ["vite.config.ts"]
}
```

## VSCode (Local) setting.json

```json
{
    "editor.inlineSuggest.suppressSuggestions": true,
    "editor.suggest.showWords": false,
    "editor.stickyScroll.enabled": false,
    "typescript.updateImportsOnFileMove.enabled": "always",
    "eslint.validate": [
        "javascript",
        "javascriptreact",
        "typescript",
        "typescriptreact"
    ],
    "eslint.useFlatConfig": true,
    "eslint.enable": true,
    "editor.codeActionsOnSave": {
        "source.fixAll.eslint": "explicit"
    },
    "typescript.preferences.importModuleSpecifier": "shortest",
    "javascript.preferences.importModuleSpecifier": "shortest",
    "typescript.suggest.autoImports": true,
    "typescript.suggest.paths": true,
    "typescript.preferences.includePackageJsonAutoImports": "on"
}
```

## VSCode (Global) setting.json

```json
{
    "editor.inlineSuggest.suppressSuggestions": true,
    "editor.suggest.showWords": false,
    "editor.stickyScroll.enabled": false,
    "typescript.updateImportsOnFileMove.enabled": "always",
    "[vue]": {
        "editor.defaultFormatter": "Vue.volar"
    },
    "github.copilot.enable": {
		"*": true,
		"plaintext": false,
		"markdown": false,
		"scminput": false,
		"typescript": false,
		"vue": false
	},
    "workbench.editor.enablePreview": false,
    "github.copilot.advanced": {},
    "extensions.ignoreRecommendations": true,
    "redhat.telemetry.enabled": true,
    "diffEditor.ignoreTrimWhitespace": false,
    "github.copilot.nextEditSuggestions.enabled": true
}
```