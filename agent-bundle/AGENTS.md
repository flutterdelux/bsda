# BSDA Workspace Instructions for AI Agents

This workspace follows **Backend Slice Driven Architecture (BSDA)** and uses **`bsda_cli`** for scaffolding, database management, and automation.

## Critical Guardrails (Always Enforce)
1. **Strict `snake_case`:** All versions, features, models, sequences, properties, tables, migrations, folders, and Dart files must use lowercase `snake_case`.
2. **Strict Layer Isolation:**
   - `handler` handles HTTP routing, request parsing, and response formatting; it must only call `service` (never `repository` directly).
   - `service` contains business logic and orchestrates data; it calls `repository` and other domain services.
   - `repository` handles database queries (using parameterized queries) and data mapping; it must not contain HTTP or business logic.
3. **CLI-First Generation:** Prefer `bsda_cli` commands (`bsda gen`, `bsda rm`, `bsda run`, `bsda migrate`, `bsda seed`, `bsda drb`, `bsda fix-import`, `bsda hurl`) over manually creating boilerplate files.

## Architecture Specifications
Start by reading `.bsda/architecture/getting-started.md` for the core principles and recommended reading order, then explore the detailed specifications inside `.bsda/architecture/` (see `.bsda/architecture/README.md` for the full index):
- `.bsda/architecture/getting-started.md` — Core principles, setup, and recommended reading order.
- `.bsda/architecture/architecture/` — Overview, foundations, principles, structure, dependency rules, sequence pattern, and layer responsibilities (`handler`, `service`, `repository`, `shared`).
- `.bsda/architecture/conventions/` — Coding standards and naming/file organization conventions.
- `.bsda/architecture/guides/` — Development workflow, database migrations & seeds, and API testing strategy (Hurl & Dart tests).

## CLI Tooling Reference (`bsda_cli`)
If `.bsda/cli/` is present in this workspace, read `.bsda/cli/README.md` before running any `bsda` command:
- `.bsda/cli/getting-started.md` — End-to-end backend workspace & feature scaffolding workflows.
- `.bsda/cli/commands/` — Exact flags, options, and examples for `create`, `gen`, `rm`, `run`, `drb`, `fix-import`, `migrate`, `seed`, `serve`, `hurl`, and `doctor`.
- If `.bsda/cli/` is not installed, run `bsda <command> --help` to verify exact command options before execution.
