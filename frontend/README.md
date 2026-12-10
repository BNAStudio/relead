# ReLead frontend

The frontend is a React application built with TypeScript and Vite. React Router runs in Data Mode; the current routes provide a minimal home page and a not-found page.

## Source structure

```text
src/
├── app/
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── NotFoundPage.tsx
│   │   └── RootLayout.tsx
│   ├── router/
│   │   └── router.tsx
│   └── App.tsx
├── assets/
│   └── brand/
└── main.tsx
```

`main.tsx` mounts `App` inside React `StrictMode`. `App` renders the shared `RouterProvider`; the router is created once in `app/router/router.tsx`. Its root route renders an `Outlet` and nests the home index route and the not-found route. Page components are loaded lazily through route `lazy` functions.

The router uses `@/` imports, which resolve to `src/` in both TypeScript and Vite. Keep route definitions in `app/router/` and route page modules in `app/pages/`. Keep the root route layout minimal; broader application layout and features are outside this routing foundation.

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
