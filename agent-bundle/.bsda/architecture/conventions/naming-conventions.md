# Naming Conventions

Consistent names keep routes, generated files, and architecture boundaries discoverable.

## Files and identifiers

The CLI's current naming validation for backend, feature, model, property, table, sequence, migration, and seed names follows lowercase `snake_case`:

```text
notes_api
create_order
order_create_request
created_at
create_orders_table
reference_statuses
```

Version names use `v` followed by a positive integer: `v1`, `v2`.

Dart types use `UpperCamelCase`; methods and fields use `lowerCamelCase`, following Dart conventions. Generated layer files use suffixes such as `_handler.dart`, `_service.dart`, and `_repository.dart`.

## Feature paths

```text
lib/src/<version>/<feature>/handlers/<feature>_handler.dart
lib/src/<version>/<feature>/services/<feature>_service.dart
lib/src/<version>/<feature>/repositories/<feature>_repository.dart
lib/src/<version>/<feature>/models/<model>.dart
```

A request model should communicate operation/input purpose, for example `order_create_request` or `order_update_request`.

## Routes

Use resource-oriented, lowercase paths and HTTP verbs for operation semantics:

```text
GET    /api/v1/orders
GET    /api/v1/orders/:id
POST   /api/v1/orders
PATCH  /api/v1/orders/:id
DELETE /api/v1/orders/:id
```

Keep an authority namespace when it clarifies a security boundary, such as `/platform/tenants` versus `/tenant/profile`. Authentication and authorization remain enforced separately.

## Persistence artifacts

- Migration names describe a schema action: `create_orders_table`, `add_status_to_orders`.
- Migration filenames use the generated UTC timestamp prefix plus the snake_case name.
- Seed names identify a one-time data operation, such as `reference_order_statuses`.
- Use `snake_case` for database tables and columns; keep names aligned with model metadata.

## Consistency

Do not encode every implementation detail in a name. Names should identify ownership and intent. Once a repository establishes a more specific convention, document it and apply it consistently.
