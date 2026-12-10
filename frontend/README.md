# ReLead frontend

The frontend is a React application built with TypeScript and Vite. React Router runs in Data Mode with a minimal home page and system-level not-found and error handling.

## Providers and error handling

`src/main.tsx` mounts `App` in React StrictMode. `App` delegates provider composition to
`src/app/providers/AppProviders.tsx`, which composes the shared React error boundary, Material UI's
`ThemeProvider` and `CssBaseline`, and React Router's `RouterProvider`.

The global boundary catches rendering errors that reach it from its descendants. Its fallback
focuses the heading, displays a generic message, and offers a keyboard-accessible button to reload
the current page. React Router continues to handle route errors through `SystemErrorPage`.
The React fallback, route error page, and 404 share `ErrorState`. It renders a labelled main
landmark and focuses its heading on mount. Each caller supplies its message and recovery action.
Page introductions and the Overview empty state are defined in their owning pages.

## Design system

`src/shared/theme/tokens.ts` defines the ReLead palette, semantic colors, spacing, breakpoints, and
corner radius. `theme.ts` configures Material UI typography, elevation, keyboard focus, and defaults
for buttons, links, and text fields.

Use theme values in Material UI components and `sx` styles. Brand teal pairs with navy text on filled
controls. Use the darker teal for secondary text and outlines on light surfaces. The theme emits
CSS variables and defines a light color scheme. A dark palette and mode switch can be added when
their color pairs have been validated.

## Routing

- `src/app/router/router.ts` defines the route tree. The root renders nested routes through `Outlet` and handles route errors with `SystemErrorPage`.
- `src/config/paths.ts` defines paths used by routes and links. If a route needs parameters, define its URL builder here using React Router’s `generatePath`.
- `src/app/pages/` contains the page components. The router loads the home page at `/` and the 404 page for unmatched URLs on demand.

The home route is public. The wildcard 404 is a system route. Guest-only and private routes depend on backend authentication. Permission-restricted routes and shared links require server-side authorization before registration.

## Layouts

- `PublicLayout` renders the home route (`/`) with a white brand header and a responsive welcome
  card that uses the existing ReLead mark.
- `SharedLayout` is a reading-oriented shell with a teal top border and a narrower white content
  surface for a future authorized shared branch.
- `AppLayout` combines a navy sidebar, a 64 px header, and an independently scrolling main
  region. The sidebar defaults to 248 px on desktop and 72 px on tablets. Toggling it changes
  its width until the layout remounts. On mobile the header opens a temporary drawer that closes
  after navigation. Sidebar and drawer transitions respect reduced-motion preferences.
- `AppHeader` stays visible above the scrolling main region. Its breadcrumbs use the
  matched routes' `handle.title` values. Define workspace titles in `src/config/navigation.ts`
  and reuse them in route handles and page headings. On mobile the header displays the current
  page title with the drawer toggle.
- `src/config/navigation.ts` defines the main and bottom sidebar links. React Router highlights
  a link for its own URL and its descendants. Register a destination only when its route is
  implemented and its access rules are in place.
- Layouts render route children through `Outlet` and own the main landmark. Child pages supply
  the content. Layout dimensions live in `src/shared/theme/tokens.ts`.

Register future private or shared layouts as parent routes when the corresponding authorization
is ready. The root router still handles the wildcard 404 and route errors.

## Environment configuration

From `frontend/`, copy `.env.example` to `.env.local` before running the app. Set
`VITE_API_BASE_URL` to the API base URL. The example uses `http://localhost:8000/api/v1`.
Set the variable in the build environment for deployed builds. Vite exposes this value to
the browser and embeds it at build time, so use a public endpoint URL and keep credentials out.
Git ignores local environment files and tracks the example.

Import the validated `env.apiBaseUrl` and the `isDevelopment` flag from `@/config/env`.
Loading the configuration fails with an explicit error if the URL is missing or invalid. Use an
absolute HTTP(S) URL without credentials, a query, or a fragment.

## API contracts

FastAPI's OpenAPI schema will be the single source of truth for API contracts. Once the backend
schema is available, use `openapi-typescript` to generate the TypeScript contracts. Regenerate
them whenever the schema changes. Never edit generated types by hand.

Use the generated types for Axios request inputs and responses in TanStack Query query and
mutation functions. Keep generated API contracts separate from frontend UI models. Map API
responses to UI models in feature code when a view needs a different shape.

## HTTP client

Import `apiClient` from `@/shared/api/client` for API requests. It uses the validated
`env.apiBaseUrl` and a default timeout of 30 seconds. Use Axios request and response types
for payloads. In query functions, pass TanStack Query's `signal` directly to Axios, for example
`apiClient.get(url, { signal })`, and return the response data. Forward the same signal to
every request made by that query. Axios rejections retain their original error, including
cancellation and response details.

When a real endpoint calls for a longer wait, such as a long-running AI operation, pass
`timeout` in milliseconds in that request's Axios options alongside `signal`. Use a finite,
endpoint-specific value. Timeouts remain distinct from cancellations and do not retry automatically.

## API errors

`normalizeApiError` in `src/shared/api/errors.ts` classifies errors as HTTP, network, timeout,
cancellation, or unexpected. HTTP errors retain their status. The original Axios rejection still
holds backend details in `response.data` for feature code that can validate a known response shape.
Keep raw response bodies, headers, and exception messages out of user-facing text and logs.

`SystemErrorPage` uses the existing `ErrorState` and selects safe messages for invalid requests
(400 and 422), authentication and access failures (401 and 403), missing resources (404),
conflicts (409), rate limits (429), and server failures (5xx). Treat cancellation separately
and skip failure feedback for requests the caller intentionally aborted.

## Server state

`src/shared/api/query-client.ts` creates one TanStack Query client outside React. `AppProviders`
provides it to routes. Query results stay fresh for 60 seconds and inactive entries are kept for
5 minutes. Window focus does not trigger a refetch. Queries retry at most twice for Axios network
errors and HTTP 502, 503, or 504. Mutations, cancellations, timeouts, other HTTP responses, and
unexpected errors are not retried automatically.

Start each query key with the owning feature. For organization-scoped data, put the organization
ID next, then the resource and every input that affects the result. Use
`[feature, organizationId, resource, params]` for scoped data and `[feature, resource, params]`
for global data. Define keys in the feature that owns the query.

Use the same key for consumers of the same response. TanStack Query shares in-flight requests
for matching keys on the same client. Use React state for UI concerns such as open panels
and unsaved form input.

### Query and mutation states

- **Loading:** Show an initial loading state when a query is fetching without data (`isLoading`).
  For an idle or paused pending query, show the missing prerequisite or connection state.
- **Pending:** Keep existing data visible during background refetches. For writes, use the
  mutation's `isPending` state to signal progress and disable its submit control.
- **Success and empty:** Render returned data after success. Show an empty state only when
  a successful response confirms there is no data to display.
- **Error:** Show safe, actionable feedback after retries finish. If a refresh fails and data
  is still available, keep it visible. Suppress failure feedback for intentional cancellation.

### Writes and invalidation

Mutations run concurrently by default and do not deduplicate. For a single-submit action,
route clicks and keyboard submissions through one form handler, and guard that handler
synchronously against reentry until the write settles. For operations on the same record
that must run in order, use a shared mutation `scope.id` scoped to the organization and
record. A scope queues calls and still executes each one. Use server idempotency for writes
that require duplicate protection across tabs or clients once the API supports it.

After a successful mutation, invalidate only the affected keys. Use a full key with
`exact: true` for one cached result or a feature, organization, and resource prefix for
affected lists and filters. Return or await the invalidation promise in `onSuccess` when
the UI should stay pending until refetch completes.

### Cache cleanup at authentication boundaries

Once authentication is integrated, stop rendering the outgoing account or organization's
query consumers before switching context. Cancel outgoing queries before removing their
cache entries. On sign-out or account change, clear the query and mutation caches before
mounting the next session. On an organization switch within the same account, remove outgoing
organization queries using their scoped keys. Treat responses that vary by user as private
even when they are not organization-scoped. In-flight writes may still finish server-side,
so prevent old mutation callbacks from repopulating the new session's cache.

## Development workspace preview

From `frontend/`, run `npm run dev -- --host localhost --port 5173 --strictPort` and open
[http://localhost:5173/dev/workspace](http://localhost:5173/dev/workspace). The preview renders
`AppLayout` and the Overview page. Modules marked Soon have no destination. The preview uses no
authentication or organization data. The router uses Vite's compile-time `DEV` flag directly
so the preview route and its chunks are omitted from production builds. To check the production
behavior, run `npm run build` and `npm run preview` and visit
`/dev/workspace` on the preview server. It resolves to the system 404.

## Responsive and accessibility checks

Check the public home, workspace preview, and 404 at 375, 768, 1024, and 1440 CSS px.
At 320 CSS px, verify that content reflows without horizontal scrolling. In the workspace,
confirm that the header stays visible while the main region scrolls independently.

Use the keyboard to operate the sidebar toggle and verify that the mobile drawer traps focus,
closes with Escape, and returns focus to the toggle. Check that the 404 focuses its heading
and that the recovery link works with the keyboard. Confirm that each page has a descriptive
browser title. With reduced motion enabled, check the sidebar, drawer, and compact-navigation
tooltips. These checks cover selected WCAG 2.2 AA behaviors and do not establish conformance.

## Architecture conventions

- `app/` composes the application, providers, and routes. Keep page components separate from route definitions.
- `config/` holds application configuration. Keep it independent of UI and feature code.
- `shared/` holds reusable code independent of application configuration and higher layers. The HTTP client imports the validated environment configuration.
- When needed, place domain code in `features/` and reusable page shells in `layouts/`. Both may use `config/` and `shared/`. Compose features and layouts in `app/`.
- Use PascalCase for component files, lowercase names for non-component modules, and named exports from source files. Import directly from the defining module.
- Group imports in this order: Node built-ins where applicable, packages, `@/` imports, then same-directory imports. Leave a blank line between groups.

`@/` resolves to `src/` in TypeScript and Vite. Use it for imports outside the current directory. ESLint checks layer boundaries for static imports, re-exports, and literal dynamic imports in TypeScript source. These checks can prevent cycles between layers. They do not detect cycles within a layer or resolve computed imports.

## Testing

Vitest uses the existing Vite configuration and `@/` alias. It discovers `*.test.ts` and
`*.test.tsx` files under `src/` and runs them in jsdom. The setup in `src/test/setup.ts`
loads Testing Library DOM matchers and cleans up rendered components after each test.
Import test APIs from `vitest`. TypeScript and ESLint check tests alongside application code.

Keep tests next to the source they exercise and shared testing infrastructure under `src/test/`.
Call `renderWithProviders` from `@/test/render` once per component test. It supplies the MUI theme,
a fresh QueryClient with query and mutation retries disabled, and a `user-event` session.
Use the returned `rerender` to keep the same providers across updates. The DOM and query
cache are cleaned up after the test. Pass `{ initialPath: '/' }` (or the path under test)
only when the component needs `MemoryRouter` context.

Prefer accessible role and name queries, awaited user interactions, and assertions about
visible behavior. Keep mocks at external boundaries when needed. The `ErrorState` test checks
heading focus, its accessible description, and the recovery action.

Infrastructure tests cover API URL validation, public and development route matching,
error classification, query retry limits, and mutation retry prevention. Environment and
route tests stub Vite's environment and restore it after each case. Retry tests use local
rejections and make no network requests. The router has no parameterized path builders yet.

Route integration tests drive the real router through the workspace, its nested Overview page,
and the public home. They cover active and disabled navigation, desktop sidebar controls,
mobile drawer keyboard behavior, and 404 recovery with development mode disabled. The tests
stub browser media queries to select a breakpoint without depending on viewport layout.

Error tests cover heading focus, safe fallback messages, route recovery links, and the global
reload action. The reload test substitutes the browser reload call because jsdom cannot reload
the document. Shared loading and empty state components and authorized private or shared
routes are not implemented yet. The integration tests cover the existing workspace placeholder
and verify that private and shared example paths fall through to the 404.

V8 coverage includes executable frontend source, including untested modules. It excludes
tests and their infrastructure, generated files, type declarations, the browser entry point,
and declarative configuration such as route constants and theme tokens. Environment validation,
route registration, and query policy remain covered as executable behavior.

The baseline from 56 passing tests is 95.14% statements, 96.47% branches, 91.17% functions,
and 94.68% lines. Run `npm run test:coverage` for the current figures and the HTML report at
`coverage/index.html`. The baseline records the current scope and is not a pass threshold.

## Browser tests

Run `npx playwright install chromium --no-shell` once, then `npm run test:e2e` from `frontend/`. On
Linux CI, use `npx playwright install --with-deps chromium --no-shell` to install browser system libraries
as well. Playwright starts a dedicated Vite development server at `http://127.0.0.1:4174`,
so the workspace preview is available. Vite receives the example API base URL by default,
and these tests run without a backend.

The suite in `e2e/` checks deep-link recovery, desktop sidebar reflow, mobile keyboard focus,
and horizontal overflow at five viewport widths. Vitest only discovers tests under `src/`.
Use `npm run test:e2e:ui` to debug interactively. Playwright writes the HTML report to
`playwright-report/` and failure screenshots and first-retry traces to `test-results/`.
CI allows up to two retries. GitHub Actions runs E2E as a separate step after `npm run ci`.
The pre-commit hook does not run browser tests.

## Quality gates

Run `npm run ci` for formatting checks, lint, tests, and the production build. The build
includes typechecking, so the CI script runs it only once. Run `npm run test:coverage` locally
for coverage alone. With `CI=true`, the existing Vitest run also collects coverage.
The root pre-commit hook runs the same CI command when staged changes touch `frontend/` and
blocks the commit if any check fails. Backend-only changes skip the gate. Staged paths
decide whether to run CI, and CI checks the frontend working tree without rewriting or
staging files. Run `npm run format` before staging fixes.

### GitHub Actions

The [Frontend CI workflow](../.github/workflows/frontend-ci.yml) runs on pull requests to
`main` and pushes to `main` that change `frontend/` or the workflow file. Run it manually
from the Actions tab when needed. Outdated runs are canceled for the same ref.

On Ubuntu, the workflow installs npm dependencies from the frontend lockfile using Node.js 24
and runs `npm run ci` with coverage enabled. It then installs Chromium and its system libraries
and runs Playwright. Husky is disabled, and the run uses the public loopback API URL from the
example configuration. No backend or secrets are needed. Coverage and Playwright reports,
including failure screenshots and retry traces when available, are retained for 7 days.

## Commands

Run these commands from `frontend/`:

| Command                 | Purpose                                              |
| ----------------------- | ---------------------------------------------------- |
| `npm run dev`           | Start the Vite development server                    |
| `npm run build`         | Typecheck and build for production                   |
| `npm run preview`       | Preview the production build                         |
| `npm run typecheck`     | Check TypeScript project references                  |
| `npm run lint`          | Run ESLint                                           |
| `npm run format`        | Format frontend files with Prettier                  |
| `npm run format:check`  | Check formatting without writing files               |
| `npm test`              | Run tests once without watch mode                    |
| `npm run test:watch`    | Rerun tests as files change                          |
| `npm run test:coverage` | Run tests once and report V8 coverage                |
| `npm run test:e2e`      | Run Chromium browser tests                           |
| `npm run test:e2e:ui`   | Open Playwright's interactive test runner            |
| `npm run ci`            | Run format checks, lint, tests, typecheck, and build |
