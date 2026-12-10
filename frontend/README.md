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

## HTTP client

Import `apiClient` from `@/shared/api/client` for API requests. It uses the validated
`env.apiBaseUrl` and a default timeout of 30 seconds. Use Axios request and response types
for payloads and pass an `AbortSignal` through the request options to cancel a request.
Axios rejections retain their original error, including cancellation and response details.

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

Use TanStack Query for server data and React state for UI concerns such as open panels and unsaved
form input. Query functions can pass TanStack Query's `signal` directly to the existing Axios client.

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

## Commands

Run these commands from `frontend/`:

| Command                | Purpose                                |
| ---------------------- | -------------------------------------- |
| `npm run dev`          | Start the Vite development server      |
| `npm run build`        | Typecheck and build for production     |
| `npm run preview`      | Preview the production build           |
| `npm run typecheck`    | Check TypeScript project references    |
| `npm run lint`         | Run ESLint                             |
| `npm run format`       | Format frontend files with Prettier    |
| `npm run format:check` | Check formatting without writing files |
