# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x';
import reactDom from 'eslint-plugin-react-dom';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

# Frontend quality gates

The monorepo Git hook is managed by Husky at `.husky/pre-commit`. It checks staged paths and skips all frontend work when no staged path starts with `frontend/`, so backend-only commits remain unaffected.

For staged frontend files, `lint-staged` runs ESLint with fixes and Prettier on JavaScript and TypeScript files, and Prettier on supported JSON, CSS, Markdown, HTML, and SVG files. The hook then runs the frontend `typecheck`, `lint`, `format:check`, and `test` scripts when configured. Any task failure blocks the commit. Missing scripts and missing CI workflow configuration are printed as explicit skips; detected GitHub Actions CI runs remotely and is not duplicated in the hook.

Install dependencies with `cd frontend && npm ci`; the `prepare` script configures Husky to use the monorepo-root `.husky` directory. Husky hooks run in non-interactive shells and use npm and POSIX shell commands supported on macOS, Linux, and CI.

## Frontend architecture

`src/main.tsx` is the Vite entry point. It mounts `src/app/App.tsx`, which composes the application shell, providers, and top-level navigation. App code can compose features, layouts, shared UI, and configuration; lower-level modules should not import from `app`.

Create these directories when they contain real code:

- `src/features/` holds domain capabilities and their UI, state, and domain-specific helpers. Features may depend on `shared` and `config`; cross-feature composition belongs in `app`.
- `src/layouts/` holds reusable page shells. Layouts may depend on `shared`, but features and app code are passed in through composition rather than imported by a layout.
- `src/config/` holds app-wide environment parsing and configuration. It should not depend on UI or feature modules.
- `src/shared/` holds domain-agnostic components, hooks, types, and utilities. It should not depend on app, feature, or layout modules.
- `src/assets/` holds source-managed static assets, grouped by purpose. Brand favicons currently live in `src/assets/brand/`.

Keep dependencies directed from app composition toward lower-level modules, avoid cycles and barrel files, and use the `@/` alias for imports rooted at `src/`. Add a directory only when its first responsibility-specific file exists.
