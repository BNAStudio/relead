# ReLead frontend

ReLead's React frontend uses Vite, TypeScript, React Router Data Mode, and Material UI.
The public home, system 404, and local workspace preview are implemented. The preview
has a responsive shell and an Overview page. Sidebar entries marked **Soon** are placeholders
without destinations.

## Local setup

From `frontend/`, use Node.js 24 and npm 11. Run `nvm use` if you use nvm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open the URL printed by Vite. The home is at `/` and the development workspace is at
`/dev/workspace`. Neither page needs a running backend.

`VITE_API_BASE_URL` is required. The example value is `http://localhost:8000/api/v1`.
Use an absolute HTTP(S) URL without credentials, a query, or a fragment. Vite embeds
this public value in the browser bundle, so do not put secrets in it. Local environment
files are ignored by Git. Set the value before building for deployment. Vite rejects
missing or invalid values before bundling. The browser uses the same validation rules
at startup and shows a configuration message if the app cannot start.

## Architecture and conventions

| Location               | Responsibility                                                         |
| ---------------------- | ---------------------------------------------------------------------- |
| `src/main.tsx`         | Browser entry point and React StrictMode                               |
| `src/app/`             | Providers, route tree, and public and system pages                     |
| `src/features/`        | Feature code, currently the local workspace Overview                   |
| `src/layouts/`         | Public shell, workspace shell, and an unregistered shared shell        |
| `src/config/`          | Environment validation, route paths, and workspace navigation metadata |
| `src/shared/`          | Error UI, theme and tokens, Axios and TanStack Query infrastructure    |
| `src/test/` and `e2e/` | Shared Vitest setup and Playwright browser tests, respectively         |

Use PascalCase for component files, lowercase kebab-case for multiword non-component
modules, and named exports. Group Node built-ins, external packages, `@/` imports, and
same-directory imports in that order. Use `@/` for cross-directory imports under `src/`.
ESLint enforces mapped layer boundaries for static imports, re-exports, and literal
dynamic imports. It does not detect cycles within a layer or resolve computed imports.

Compose features and layouts in `app/`. Features and layouts may depend on `config/` and
`shared/`. Keep `config/` independent of UI and keep `shared/` independent of higher layers.
The Axios client has a narrow lint exception to read `@/config/env`. TypeScript uses strict
app and tooling projects, including tests. ESLint, Prettier, and EditorConfig define the
repository's linting and formatting conventions.

### Routes, layout, and UI

The [route tree](src/app/router/router.ts) lazy-loads the home, 404, and workspace pages.
Routes and navigation share constants in `src/config/paths.ts`. Keep the main landmark in
the layout and render matched content through its `Outlet`. Workspace breadcrumbs use the
titles declared in `src/config/navigation.ts`.

The workspace has an independently scrolling main region, an expandable desktop sidebar,
and a mobile drawer. MUI uses a single light theme with CSS variables and tokens for brand
colors, typography, spacing, motion, and layout dimensions. Use theme tokens when styling
new components. A dark scheme has not been implemented.

`AppProviders` composes the global React error boundary, MUI theme, TanStack Query, and the
router. The router has an initial loading status and a route error boundary. The global
fallback, route errors, and 404 use the shared `ErrorState` for safe messages, heading focus,
and recovery actions.

In a standard production build, Vite removes the development workspace branch and its page
chunks. With a server that falls back to `index.html`, visiting `/dev/workspace` in production
renders the client-side 404. This build flag is for the local preview. Future protected and
shared pages require authorization from the backend.

## API and state

`src/shared/api/client.ts` exports the Axios client with the validated base URL and a
30-second timeout. Pass TanStack Query's `signal` to Axios and return the response data.
Use a finite, request-level `timeout` override if a real endpoint warrants it.
`normalizeApiError` classifies HTTP, network, timeout, canceled, and unexpected errors.
Show safe UI messages and keep raw Axios response details out of user-facing text and logs.

TanStack Query uses one in-memory client. Queries stay fresh for 60 seconds, inactive
entries are collected after 5 minutes, and window focus does not trigger a refetch.
Only network errors and HTTP 502, 503, and 504 get up to two query retries. Mutations,
timeouts, cancellations, and other failures do not retry automatically.

Use keys such as `[feature, organizationId, resource, params]` for organization data and
`[feature, resource, params]` for public data independent of the current organization.
Include inputs that change the response. Keep UI state in React. Show an initial loading state only while
fetching without data, retain data during refresh, and show an empty state only after
a successful empty response. Suppress intentional cancellation feedback.

Keep submit controls disabled while a write is pending and guard handlers against
duplicate submission. Mutation scope can serialize writes but does not deduplicate
them. On success, invalidate the affected key or the narrow feature, organization, and
resource prefix. Await invalidation when the UI should remain pending through refresh.

### Pending integrations

- Authentication, user and organization data, private routes, permissions, and shared-link
  authorization are pending. Cancel and remove outgoing organization queries on a switch.
  On sign-out or account change, cancel old requests and clear both caches before mounting
  the next session. Keep old write callbacks from updating the next session.
- FastAPI OpenAPI will be the source of truth for API contracts. Once the schema is
  available, generate TypeScript contracts with `openapi-typescript` and regenerate on
  schema changes. Keep generated types separate from UI models. Use them with Axios and
  TanStack Query, and never edit generated files by hand.
- The current pages do not call backend endpoints. The shared layout is available but has
  no registered route, and the query cache and workspace UI state are not persisted.

## Testing and quality gates

Vitest discovers colocated `*.test.ts` and `*.test.tsx` files under `src/`. The shared setup
provides jsdom matchers and cleanup. Use `renderWithProviders` for MUI, an isolated
QueryClient, and a user-event session. Opt into `MemoryRouter` only for routing context.
Prefer accessible queries and behavior assertions.

V8 coverage includes untested executable source and excludes declarations, generated code,
test infrastructure, the browser entry point, and declarative configuration. The baseline
is 95.19% statements, 95.97% branches, 91.42% functions, and 94.68% lines. It is a reference,
not a threshold. The HTML report is written to `coverage/index.html`.

Install Chromium once with `npx playwright install chromium --no-shell`. On Linux CI,
add `--with-deps`. Playwright starts Vite at `http://127.0.0.1:4174` using the example
API URL unless an override is supplied. Browser tests cover direct links, 404 recovery,
sidebar reflow, mobile drawer keyboard focus, and horizontal overflow from 320 to 1440 px.
These checks do not establish WCAG conformance.

Run `npm run ci` for format checks, lint, Vitest, and build. Build includes typecheck.
With `CI=true`, the Vitest run also collects coverage. The root Husky hook invokes this
command when staged paths touch `frontend/`. Lint-staged temporarily hides unstaged
changes and untracked files, runs the checks against staged content, and restores local
edits even when a check fails. Stage your fixes before retrying. Ignored local settings
such as `.env.local` remain available to the build. Browser tests run outside pre-commit.

[Frontend CI](../.github/workflows/frontend-ci.yml) uses Ubuntu, Node.js 24, a cached npm
download store, and `npm ci`. Husky is disabled. The workflow runs the frontend gates and
Chromium E2E and retains coverage and browser reports for seven days. See the
[root README](../README.md#frontend-ci-before-merging) for PR and merge requirements.

## Commands

Run from `frontend/`.

| Command                 | Purpose                                               |
| ----------------------- | ----------------------------------------------------- |
| `npm run dev`           | Start the Vite development server                     |
| `npm run build`         | Typecheck and build for production                    |
| `npm run preview`       | Serve the production build locally                    |
| `npm run typecheck`     | Check both TypeScript projects                        |
| `npm run lint`          | Run ESLint                                            |
| `npm run format`        | Format files with Prettier                            |
| `npm run format:check`  | Check formatting                                      |
| `npm test`              | Run Vitest once                                       |
| `npm run test:watch`    | Run Vitest in watch mode                              |
| `npm run test:coverage` | Run Vitest and produce a V8 coverage report           |
| `npm run test:e2e`      | Run Chromium browser tests                            |
| `npm run test:e2e:ui`   | Open the Playwright runner                            |
| `npm run ci`            | Run format checks, lint, Vitest, typecheck, and build |
