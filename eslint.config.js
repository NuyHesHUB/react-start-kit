import js from "@eslint/js";
import globals from "globals";
import reactPlugin from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import typescriptPlugin from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";
import importPlugin from "eslint-plugin-import";

/**
 * ESLint 설정 파일
 * 필요한 모듈 및 버전:
 * ```
 * "@eslint/js": "9.34.0",
 * "@types/node": "^24.3.0",
 * "@types/react": "^18.2.65",
 * "@types/react-dom": "^18.2.22",
 * "@typescript-eslint/eslint-plugin": "^8.42.0",
 * "@typescript-eslint/parser": "^8.42.0",
 * "@vitejs/plugin-react-swc": "^3.4.0",
 * "eslint": "9.34.0",
 * "eslint-import-resolver-typescript": "^4.4.4",
 * "eslint-plugin-import": "^2.32.0",
 * "eslint-plugin-react": "^7.37.5",
 * "eslint-plugin-react-hooks": "^5.0.0",
 * "eslint-plugin-react-refresh": "^0.4.6",
 * "globals": "^13.24.0",
 * "typescript": "~5.4.5",
 * "typescript-eslint": "^8.42.0",
 * "vite": "^5.3.10"
 * ```
 */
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
			// import 플러그인 파서 설정
            "import/parsers": {
                "@typescript-eslint/parser": [".ts", ".tsx"]
            }
		},
		rules: {
			...js.configs.recommended.rules,
			...reactPlugin.configs.recommended.rules,
			...reactHooks.configs.recommended.rules,
			// React 17 이상에서는 import React from "react" 불필요
			"react/react-in-jsx-scope": "off", 
			// Hook의 최상위 호출 강제
			"react-hooks/rules-of-hooks": "error",
			// 의존성 배열 누락 경고
			"react-hooks/exhaustive-deps": "warn",
			// Vite 개발 중 HMR 안전 규칙
			"react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
			// 들여쓰기 탭으로 통일 (switch/case 1단계, 템플릿 리터럴 무시)
			"indent": ["error", "tab", {
				"SwitchCase": 1,
				"ignoredNodes": ["TemplateLiteral"],
			}],
			// 세미콜론 사용
			"semi": ["warn", "always"],
			// 따옴표는 홑따옴표 사용, 템플릿 리터럴은 허용
			"quotes": ["warn", "single", { "allowTemplateLiterals": true }],
			"jsx-quotes": ["warn", "prefer-single"],
			// 속성에 따옴표는 필요한 경우에만 사용
			"quote-props": ["warn", "as-needed"],
			// 객체 리터럴 중괄호 내 공백
			"object-curly-spacing": ["error", "always"],
			// 객체 리터럴 속성 정렬 안함
			"object-property-newline": "off",
			// 사용되지 않는 변수 에러 off
			"no-unused-vars": "off",
			// 탭 사용 허용
			"no-tabs": "off", 
			// import 순서 및 그룹화 설정
			"import/order": ["error", {
                "alphabetize": { "order": "asc", "caseInsensitive": true },
                "groups": [
					"object",
                    "builtin",
                    "external",
                    "internal",
                    "unknown"
                ],
                "newlines-between": "never", // 그룹 간 빈 줄 없음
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