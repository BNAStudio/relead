# ReLead

AI-powered sales intelligence and automation platform.

## Contributing

- **Branches** follow `<type>/<short-kebab-case-description>`, for example `feat/frontend-foundations` or `fix/workspace-navigation`. Open pull requests against `main`.
- **Commits and PR titles** follow Conventional Commits using `type(scope): short summary`. Use a scope when it clarifies the area, as in `fix(frontend): restore drawer focus`.
- **Merges** use squash merge. Use the PR title as the squash commit subject so the entry in `main` follows Conventional Commits.

Fill in the [pull request template](.github/pull_request_template.md) with the scope of the change and the checks you ran.

### Frontend CI before merging

The [Frontend CI workflow](.github/workflows/frontend-ci.yml) runs on pull requests targeting `main` and pushes to `main` when changes touch `frontend/**` or the workflow file itself. For those PRs, wait for Frontend CI to pass on the latest revision before squash merging. Backend-only and root documentation changes fall outside those filters. The workflow also supports manual runs from the Actions tab.

Frontend CI runs `npm run ci` (format check, lint, Vitest with coverage, typecheck, and build) and then runs the Chromium Playwright suite. See the [frontend README](frontend/README.md#quality-gates) for local commands.
