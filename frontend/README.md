# ReLead frontend

The frontend is a React application built with TypeScript and Vite. React Router runs in Data Mode with a minimal home page and system-level not-found and error handling.

## Providers and error handling

`src/main.tsx` mounts `App` in React StrictMode. `App` delegates provider composition to
`src/app/providers/AppProviders.tsx`, which wraps `RouterProvider` in the shared React error boundary.

The global boundary catches rendering errors that reach it from its descendants. Its fallback
focuses the heading, displays a generic message, and offers a keyboard-accessible button to reload
the current page. React Router continues to handle route errors through `SystemErrorPage`.

## Routing

- `src/app/router/router.tsx` defines the route tree. The root renders nested routes through `Outlet` and handles route errors with `SystemErrorPage`.
- `src/app/router/paths.ts` defines paths used by routes and links. If a route needs parameters, define its URL builder here using React Router’s `generatePath`.
- `src/app/pages/` contains the page components. The router loads the home page at `/` and the 404 page for unmatched URLs on demand.

Both routes are public. Guest-only and private routes depend on backend authentication. Permission-restricted routes and shared links require server-side authorization before registration.

## Import alias

`@/` resolves to `src/` in the TypeScript app project and Vite. Use it for app-to-app imports.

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
