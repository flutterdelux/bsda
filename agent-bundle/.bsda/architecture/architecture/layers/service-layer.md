# Service Layer

The Service coordinates one or more operations for a feature. It is the application-facing step between HTTP handling and persistence.

## Responsibilities

A Service is responsible for:

- exposing feature operations to its Handler;
- coordinating one or more Repository calls for an operation;
- applying application/business rules that are not HTTP parsing or SQL mechanics;
- deciding operation-level behavior for missing or conflicting data;
- defining the point at which a multi-step workflow should succeed or fail.

A Service is not responsible for:

- accepting Shelf `Request` or returning Shelf `Response`;
- parsing HTTP headers or route paths;
- building SQL statements or accessing the Postgres pool directly;
- formatting the external response envelope.

## Typical structure

```text
lib/src/v1/<feature>/services/<feature>_service.dart
```

The CLI generates a Service with a Repository dependency. A basic generated method often delegates to one Repository method. As the application grows, cross-repository coordination and application rules belong here rather than in a route callback.

## Results and errors

Be explicit about operation outcomes: a model/list result, a successful no-payload result, or a known application error. Generated methods may convert a missing single record or unsuccessful delete into a not-found exception, which the shared error middleware maps to HTTP 404. Keep exceptions from the database driver from becoming user-facing details.

Do not catch and silently discard errors. If an operation needs a transaction spanning multiple repository actions, make the transaction boundary an explicit design decision; the current sequence generator does not automatically infer such a transaction.

## Dependencies

Allowed: feature/shared models, Repository dependencies, and application-level collaborators or errors.

Avoid: Shelf types, route registration, raw SQL, Postgres pool/session types, and another feature's private handler or repository without an explicit cross-feature contract.

## Tests

Unit-test application decisions without a network server or live database where possible. Cover success, missing data, invalid state transitions, and repository failures. Add integration tests for transaction or persistence behavior that cannot be established by a Service unit test.
