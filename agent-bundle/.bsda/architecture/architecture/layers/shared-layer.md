# Shared & Runtime Layer

Shared contains technical infrastructure and stable components reused across features. It complements, rather than replaces, feature ownership.

## Typical shared areas

The current BSDA CLI scaffold includes or generates shared areas such as:

```text
lib/src/shared/
├── converters/
├── databases/
├── di/
├── enums/
├── errors/
├── middlewares/
├── models/
├── utils/
└── validators/
```

Exact contents vary by CLI version and project customization.

## Ownership rule

Put a component in shared when it has multiple legitimate consumers and a stable shared contract. Examples include the database client, error/response helpers, common middleware, environment reading, and stable return models used by several features.

Keep a component feature-local when it represents that feature's input, output, business rules, or persistence mapping. Request models are feature-scoped in the current CLI. A shared directory must not import feature-private types.

## Composition and dependency injection

The server is the composition root for global runtime setup. It initializes infrastructure, registers global dependencies, creates version routers, and serves the Shelf handler. Version composition registers a version's dependencies and mounts its router; feature composition registers its Repository, Service, and Handler.

The current scaffold uses GetIt service location with constructor injection into generated classes. Keep registrations grouped by scope and avoid hidden registration side effects inside business operations.

## Middleware and security

Shared middleware can provide request logging, error handling, authentication, and role checks. Having middleware in the shared directory does not mean endpoints are protected: mount and configure it intentionally, and verify ordering in the request pipeline. See [Authentication & Authorization](/guides/authentication-authorization).

## Environment and secrets

The scaffold's `.env.example` documents runtime values. CLI commands such as `bsda serve`, `bsda migrate`, and `bsda seed` load `.env` for their child process. A server launched directly reads the process environment. Never commit production credentials, JWT signing secrets, or password values.
