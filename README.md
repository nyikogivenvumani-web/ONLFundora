# ONL Fundora

Funding-readiness platform for SMEs, funding institutions and the ONL Fundora team.
See [Implementation_plan.md](Implementation_plan.md) for scope, decisions and phases.

## Layout

| Path                 | What                                                                               |
| -------------------- | ---------------------------------------------------------------------------------- |
| `apps/api`           | Express + Prisma backend (T-05), Vitest                                            |
| `apps/web`           | One React app with role-based areas: `/sme`, `/institution`, `/admin` (T-10, T-11) |
| `packages/shared`    | Types and constants shared by both (roles, slot rules, lifecycle)                  |
| `infra/terraform`    | AWS af-south-1 infrastructure (T-01, T-12); see its README                         |
| `docker-compose.yml` | Local Postgres + pgvector, Redis, SeaweedFS (S3 stand-in)                          |

## Prerequisites

Node 24 (`.nvmrc`), Docker Desktop, Terraform, AWS CLI, GitHub CLI.

## Getting started

```sh
npm install
cp .env.example .env          # fill in keys as needed; never commit .env
npm run services:up           # Postgres, Redis, SeaweedFS S3
npm run db:generate
npm run db:migrate            # once the data model has migrations
npm run dev                   # API on :4000, web on :5173 (web proxies /api to the API)
```

Local S3 endpoint: http://localhost:9000 (key `fundora`, secret `fundora-dev-secret`). MinIO is not
used because its images are no longer published.

## Checks

```sh
npm run format:check
npm run lint
npm run typecheck
npm test                      # Vitest
npx playwright install chromium   # once
npm run test:e2e              # Playwright
```

CI runs the same checks on every push to `main` and on pull requests, plus `terraform validate`.

## Notes

- TypeScript is pinned to 6.0 because typescript-eslint does not support 7.0 yet.
- Prisma is pinned to 7.10 (npm's `latest` tag points to an 8.0 release candidate).
- npm blocks dependency install scripts by default; esbuild works without them. Review
  pending ones with `npm approve-scripts --allow-scripts-pending`.
