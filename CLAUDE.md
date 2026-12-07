# CLAUDE.md: examensArbete2 (project rules)

Project-only rules. When this folder sits inside the owner's workspace, `../CLAUDE.md` applies too.

examensArbete2 = Developer Infrastructure Dashboard (idea 1 in [work/source/guide.txt](work/source/guide.txt)): React + TS, ASP.NET Core Web API (.NET 10), PostgreSQL, Docker Compose, Ubuntu. 6-week plan: [ARBETSPLAN.md](ARBETSPLAN.md).

## Build / test / run (planned; fill in when the solution exists in week 1)
- Build: `dotnet build` · frontend: `npm --prefix web run build`
- Tests (smoke): `dotnet test` (unit) · Tests (full): `dotnet test` + `npx playwright test`
- Run: `docker compose up` (API, web, PostgreSQL, worker)

## Project rules
- Docker is controlled only from the backend, never from the browser; only Admin may start/stop/restart.
- Every control endpoint gets a negative test (a Viewer cannot change a container).
- Secrets never in git: `.env.example` with placeholders only.
- Ask the owner before adding any NuGet/npm package.
