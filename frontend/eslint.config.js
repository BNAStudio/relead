import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const parentImport = {
  regex: String.raw`(?:^|\x2f)\.\.(?:\x2f|$)`,
  message: 'Use the @/ alias for imports outside this directory.',
};

const restrictedLayers = {
  features: ['app', 'layouts', 'main'],
  layouts: ['app', 'features', 'main'],
  config: ['app', 'features', 'layouts', 'shared', 'main'],
  shared: ['app', 'features', 'layouts', 'config', 'main'],
};

function sourceRules(...patterns) {
  return {
    'no-restricted-imports': ['error', { patterns }],
    'no-restricted-syntax': [
      'error',
      { selector: 'ExportDefaultDeclaration', message: 'Use named exports in src/.' },
      ...patterns.map(({ regex, message }) => ({
        selector: `ImportExpression[source.type="Literal"][source.value=/${regex}/]`,
        message,
      })),
    ],
  };
}

export default defineConfig([
  globalIgnores(['dist', 'coverage', 'playwright-report', 'test-results']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: sourceRules(parentImport),
  },
  ...Object.entries(restrictedLayers).map(([layer, forbidden]) => ({
    files: [`src/${layer}/**/*.{ts,tsx}`],
    rules: sourceRules(parentImport, {
      regex: String.raw`^@\x2f(?:${forbidden.join('|')})(?:\x2f|\.|$)`,
      message: `Modules in src/${layer}/ cannot depend on ${forbidden.join(', ')}.`,
    }),
  })),
  {
    files: ['src/shared/api/client.ts'],
    rules: sourceRules(parentImport, {
      regex: String.raw`^@\x2f(?!config\x2fenv$)(?:${restrictedLayers.shared.join('|')})(?:\x2f|\.|$)`,
      message: 'The shared API client may use the centralized environment configuration.',
    }),
  },
  eslintConfigPrettier,
]);
