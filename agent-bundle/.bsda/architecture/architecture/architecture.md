# Backend Sequence Driven Architecture

**Backend Sequence Driven Architecture (BSDA)** is an architecture for Dart backend services. It organizes API capabilities around an explicit **Handler → Service → Repository** sequence and uses Shelf as the HTTP foundation in the current `bsda_cli` scaffold.

BSDA continues the Flutter Delux architecture family while addressing backend concerns: HTTP boundaries, application/service behavior, persistence, versioned APIs, and shared runtime infrastructure. It is not a direct copy of FSDA's Flutter layer map. Backend code should be organized around the backend operation sequence and the ownership of each concern.

## Why sequence-driven?

A backend operation often crosses multiple technical concerns. When the path is implicit, request parsing, business decisions, SQL, and HTTP response formatting can become entangled in route callbacks or generic utility classes.

BSDA makes the normal path visible:

```text
HTTP request
    ↓
Router → Handler → Service → Repository → Database / external source
          │           │            │
          │           │            └── persistence and result mapping
          │           └── operation coordination and application rules
          └── transport parsing, validation, status and response
```

The result returns from the Repository through the Service to the Handler, which creates the HTTP response. Each step has one primary reason to change.

## Structural boundaries

A BSDA backend is organized by:

- **Backend workspace** — one deployable Dart service, with its configuration, runtime entry points, shared components, and operational assets.
- **API version** — a compatibility and routing boundary such as `v1`.
- **Feature** — a backend capability within an API version, containing its handlers, services, repositories, and feature-owned models.
- **Shared** — backend-wide infrastructure or contracts used by multiple features. Shared is an ownership boundary, not a general dumping folder.
- **Sequence** — one operation traced from an HTTP route through Handler and Service to Repository and back.

The API version organizes route contracts; the feature organizes cohesive capabilities; the sequence organizes executable behavior.

## Layer responsibilities

| Boundary | Owns | Avoids |
| --- | --- | --- |
| Router / version composition | Mounting API versions and feature routers; wiring dependencies | Business rules and SQL |
| Handler | HTTP input, transport validation, service call, HTTP result/status | SQL, persistence details, broad business workflows |
| Service | Operation coordination, business/application decisions, transaction/workflow boundaries | Shelf request/response types and query construction |
| Repository | Persistence queries, data-source calls, mapping records to/from application models | HTTP status, route parsing, response envelope construction |
| Shared runtime | Database client, middleware, errors, validators, environment utilities and cross-feature primitives | Feature-specific workflows or models without a shared owner |

See the [Handler](layers/handler-layer), [Service](layers/service-layer), [Repository](layers/repository-layer), and [Shared & Runtime](layers/shared-layer) references for detailed rules.

## Dependency direction

The runtime call flow goes from transport toward persistence. Dependencies should still be deliberate: the Handler may know its Service, the Service may know its Repository, and the Repository may know its database client. Lower layers should not reach upward into Shelf handlers or HTTP response helpers.

```text
Router → Handler → Service → Repository → Infrastructure
```

This is a dependency rule, not a requirement to introduce an interface for every class. Keep boundaries testable and add abstractions when they provide a real substitution or ownership benefit. The current CLI generates concrete classes and GetIt registrations; it does not generate a complete interface-driven or ports-and-adapters system. See [Dependency Rules](/architecture/dependency-rules).

## Current tooling boundary

`bsda_cli` currently scaffolds a Shelf workspace, API versions and features, Freezed/JsonSerializable models, sequence methods/routes, SQL migrations and SQL seeds. The generated examples use PostgreSQL. This implementation is an automation baseline, not proof that every architecture recommendation is generated or enforced.

For example, the shared bundle contains authentication and role middleware primitives, but the generated routes do not automatically apply an authorization policy. Similarly, model fallback for sequence return models is supported by the CLI, while request models remain feature-scoped. The [Structure](structure) and [Authentication & Authorization](/guides/authentication-authorization) pages call out these implementation boundaries.

## Further reading

- [Foundations](foundations)
- [Principles](principles)
- [Structure](structure)
- [Sequence Pattern](sequence-pattern)
- [Development Workflow](/guides/development-workflow)
