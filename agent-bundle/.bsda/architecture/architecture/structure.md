# Structure

This page is the global map of a BSDA backend. The feature-specific pages explain layer responsibilities; this page shows how the workspace is composed.

## Backend workspace

```text
backend/
├── .bsda/                  # CLI workspace metadata and batch script
├── bin/                    # Executable entry points
├── lib/src/
│   ├── shared/             # Cross-feature runtime and infrastructure
│   └── v1/                  # API version boundary
│       ├── v1.dart
│       ├── v1_injection.dart
│       ├── v1_router.dart
│       └── <feature>/
│           ├── handlers/
│           ├── services/
│           ├── repositories/
│           └── models/
├── migrations/             # Ordered SQL schema changes
├── seeds/                  # Tracked data setup SQL
├── test/
│   ├── src/                 # Unit/integration tests
│   └── hurl/                # HTTP-level API tests
├── public/
├── .env.example
├── docker-compose.yml
└── pubspec.yaml
```

The actual scaffold can contain additional files and feature-specific assets. This is a conceptual map; the CLI template and generated paths are authoritative for the current tool release.

## Workspace root and runtime

- `.bsda/config.yaml` identifies a generated BSDA workspace. The CLI's workspace-aware commands expect the current directory to be the backend root.
- `.bsda/run.sh` is a user-editable shell batch; `bsda run` executes it but does not apply migrations or start the server automatically.
- `bin/server.dart` is the HTTP entry point.
- `bin/migrate.dart` and `bin/seed.dart` are standalone database runners. Removal scripts check whether a migration/seed is already applied.
- `.env.example` documents expected environment values. Create and configure `.env` for local work; do not commit secrets.

## API version

A version is an external API contract boundary:

```text
lib/src/v1/
├── v1.dart
├── v1_injection.dart
├── v1_router.dart
└── <feature>/
```

The version router composes feature routers. The server mounts the version under a path such as `/api/v1`. Keep version-specific routes and dependency registrations within that version.

## Feature

```text
lib/src/v1/<feature>/
├── handlers/
│   └── <feature>_handler.dart
├── services/
│   └── <feature>_service.dart
├── repositories/
│   └── <feature>_repository.dart
└── models/
    ├── <model/feature>.dart
    └── <request_model>.dart
```

A feature owns its sequences and models. A feature may have several operations; the CLI commonly adds each operation to the feature's handler, service, and repository rather than generating one class per operation.

## Shared

The CLI's shared runtime includes database client/migrator/seeder, DI, errors, middleware, converters, environment helpers, response helpers, and validators. A shared return model can be placed in `lib/src/shared/models/`; sequence generation searches there after the selected feature's models. Request models are feature-local in the current implementation.

Only move an item to shared when multiple features use it and ownership is clear. Shared must not import feature-private classes.

## Test structure

- `test/src/` mirrors shared/backend units where appropriate.
- `test/hurl/<version>/<feature>.hurl` contains HTTP behavior checks for a feature.
- Hurl tests require a running server and test data/schema suitable for their requests.

## What the CLI generates

The CLI can create the Shelf workspace, version and feature skeletons, Freezed/JsonSerializable model files, repository/service/handler sequence methods and routes, optional Hurl request blocks, migration stubs, and named seed stubs. It does not generate every production concern: for example, route authorization policies and application-specific login/account flows must be designed and wired by the backend team.
