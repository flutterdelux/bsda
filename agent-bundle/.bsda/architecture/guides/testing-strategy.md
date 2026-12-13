# Testing Strategy

Test each boundary at the level where its responsibility can be observed. A passing unit test does not by itself prove the full HTTP-to-database sequence works.

## Test portfolio

| Test level | Focus | External services |
| --- | --- | --- |
| Unit | parsing helpers, validators, Service decisions, model mapping | None where possible |
| Repository integration | SQL, schema compatibility, transactions, row mapping | Test PostgreSQL/database |
| Handler/router integration | route wiring, request/response contract, middleware | Usually application/test server |
| Hurl/API | real HTTP status, headers, body, and sequence behavior | Running backend and configured data |

## Handler tests

Cover valid inputs, malformed JSON, missing/unknown fields, path parsing, expected status/envelope, missing resources, and authorization policy. Test that protected routes are actually composed with the required middleware.

## Service tests

Test business/application decisions and orchestration: success, missing dependencies/data, invalid state transitions, authorization decisions when applied here, and downstream failures. Prefer injected Repository dependencies to live database access for unit-level service tests.

## Repository tests

Use a disposable test database for query semantics, migrations, constraints, and row mapping. Keep fixtures isolated and clean up deterministically. Test transactions when an operation spans multiple writes.

## API tests

Hurl tests are stored by version and feature under `test/hurl/`. They require a running server and data/schema matching expectations. Include success and error paths, role/tenant isolation where applicable, and idempotency or duplicate behavior for mutations.

The CLI's `--hurl` generator creates example requests, but generated cases are starting points: verify their body, captured values, and expected status for the actual API contract.

## Definition of done

- [ ] Handler parses and validates input and returns the intended response.
- [ ] Service rules are covered for success and failure cases.
- [ ] Repository behavior matches the migration schema and constraints.
- [ ] Authorization and tenant boundaries have positive and negative tests.
- [ ] Migrations and any seeds are tested against a disposable database.
- [ ] Hurl/API tests pass against the composed server.
- [ ] Generated and hand-edited files have been reviewed together.
