# ReLead frontend

The frontend is a React application built with TypeScript and Vite. React Router runs in Data Mode with a minimal home page and system-level not-found and error handling.

## Providers and error handling

`src/main.tsx` mounts `App` in React StrictMode. `App` delegates provider composition to
`src/app/providers/AppProviders.tsx`, which composes the shared React error boundary, Material UI's
`ThemeProvider` and `CssBaseline`, and React Router's `RouterProvider`.

The global boundary catches rendering errors that reach it from its descendants. Its fallback
focuses the heading, displays a generic message, and offers a keyboard-accessible button to reload
the current page. React Router continues to handle route errors through `SystemErrorPage`.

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

Both routes are public. Guest-only and private routes depend on backend authentication. Permission-restricted routes and shared links require server-side authorization before registration.

## Architecture conventions

- `app/` composes the application, providers, and routes. Keep page components separate from route definitions.
- `config/` holds application configuration. Keep it independent of UI and feature code.
- `shared/` holds reusable code that does not depend on application configuration or higher layers.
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
