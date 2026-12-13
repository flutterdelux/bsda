# Repository Layer

The Repository owns persistence and external data access for a feature. It is the last feature step in the Handler → Service → Repository sequence before infrastructure.

## Responsibilities

A Repository is responsible for:

- executing database queries or calling a data source;
- parameterizing values rather than interpolating untrusted values into SQL;
- mapping stored rows to return models and request/model values to persistence parameters;
- representing persistence outcomes to the Service;
- keeping database-specific details out of Handler and Service code.

A Repository is not responsible for:

- parsing Shelf requests or selecting HTTP status codes;
- validating transport payloads;
- orchestrating a multi-feature business workflow;
- creating an HTTP response envelope.

## Typical structure

```text
lib/src/v1/<feature>/repositories/<feature>_repository.dart
```

The generated Repository skeleton receives the shared `DatabaseClient`. Sequence generation can add select/insert/update/delete operations based on the action and available model/request properties. The generated implementation uses PostgreSQL and model table/column metadata when present.

## Query and mapping rules

- Pass user values as query parameters; do not build SQL values by string interpolation.
- Keep table/column identifiers controlled by trusted model metadata or static application code.
- Map rows into the expected return model deliberately, including nullable/empty-result behavior.
- Keep schema changes in migration SQL, not in Repository methods.
- Keep seed/bootstrap values separate from normal request-time persistence operations.

The CLI's generated SQL is a starting point. Review generated queries against the authored schema, constraints, concurrency expectations, and data types.

## Transactions

Transactions belong around a cohesive persistence operation whose partial completion would violate consistency. Migration/seed runners use transactions for each file and its tracking insert. Generated business sequences do not automatically decide a transaction boundary across arbitrary operations; the application must make that policy explicit.

## Dependencies and tests

Repositories may depend on shared database clients and data-access helpers. They must not import Shelf, Handler, or route definitions. Test query/mapping behavior with a test database or an appropriately controlled database boundary; avoid relying only on string snapshots when correctness depends on SQL semantics.
