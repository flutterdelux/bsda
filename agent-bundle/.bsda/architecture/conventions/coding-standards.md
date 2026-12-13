# Coding Standards

These standards support the BSDA sequence: explicit boundaries, readable operation flow, and controlled infrastructure access.

## Keep the sequence visible

- Give operation methods names that describe behavior, such as `createOrder` or `getOrderDetail`.
- Keep route parsing in Handler, application decisions in Service, and persistence in Repository.
- Avoid hiding major business behavior in middleware, extensions, global helpers, or shell scripts.

## Typed boundaries

- Use request models for structured operation input and return models for structured results where useful.
- Validate transport shape at Handler boundaries and validate state-dependent rules in Service/application policy.
- Do not pass Shelf request/response types into lower layers.

## Database access

- Parameterize SQL values.
- Keep schema changes in migrations and non-secret data setup in seeds.
- Keep credentials out of source, logs, migrations, and seed files.
- Review generated SQL and model mapping against the actual PostgreSQL schema.

## Errors and logging

- Represent expected outcomes deliberately; do not use exceptions as invisible normal control flow.
- Log technical details at appropriate boundaries while keeping secrets and sensitive payloads out of logs.
- Return stable error codes/messages rather than exposing database driver messages to clients.

## Tests and generated files

- Test Handler contracts, Service decisions, and Repository behavior at their owning boundaries.
- Review all generated changes. The CLI does not infer authorization, tenant scope, transactions, or every validation constraint.
- Keep generated companion files under the project's build_runner workflow; do not hand-edit them.
