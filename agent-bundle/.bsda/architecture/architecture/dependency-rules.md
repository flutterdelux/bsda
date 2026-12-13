# Dependency Rules

Dependency rules keep the sequence legible and prevent transport or persistence details from leaking across boundaries.

## Direction

```text
Shelf Router
    ↓
Handler
    ↓
Service
    ↓
Repository
    ↓
Database / external data source
```

Calls and results travel through the sequence. Dependencies point toward the work each component needs: Handler knows Service, Service knows Repository contracts/implementations selected by composition, and Repository knows database or external clients.

## Dependency matrix

| Component | May depend on | Must not depend on |
| --- | --- | --- |
| Router / composition | Version routers, feature handlers, DI setup | Feature business logic, SQL |
| Handler | Shelf, request/response models, validators, its Service, response helpers | Repository, SQL, database pool |
| Service | Feature/shared models, repositories, application collaborators, domain/application errors | Shelf `Request`/`Response`, route/router types |
| Repository | Database client, SQL/PostgreSQL, models, data-source helpers | Shelf, HTTP status, Handler or Router |
| Shared database/runtime | Dart/platform and external infrastructure packages | Feature handlers/services as consumers of generic infrastructure |
| Feature | Its own files and approved shared components | Another feature's private implementation |

The matrix is a design constraint. Cross-feature operations should use an explicitly shared contract/service or a higher-level orchestration point; avoid importing another feature's private repository or handler directly.

## Transport boundary

A Handler translates transport input into typed values, calls a Service, and translates its result to a transport response. Do not pass `Request`, `Response`, headers, or Shelf `Route` objects to lower layers.

```dart
// Handler: adapt HTTP input and output.
final note = await _noteService.getNoteDetail(id);
return ResponseHelper.success(data: note);
```

```dart
// Avoid: HTTP types in a Service API.
Future<Response> getNote(Request request);
```

## Persistence boundary

Only the Repository (or a data-source helper it owns) should issue SQL or depend on Postgres query/session types. A Service can coordinate multiple repositories, but should not concatenate SQL or know table/query syntax.

```dart
// Service coordinates; repository owns SQL.
final account = await _accountRepository.findByEmail(email);
final profile = await _profileRepository.findForAccount(account.id);
```

## Composition and dependency injection

The application composition root creates shared infrastructure, registers version/feature dependencies, and mounts routers. Constructor injection keeps dependencies visible. The current CLI uses GetIt and concrete generated repository/service/handler classes; it does not generate interfaces for every dependency. Do not claim a dependency-inversion abstraction exists unless the project has actually introduced one.

## Shared boundary

Shared components must not depend on a feature. Feature-specific code may depend on shared components. If a shared component begins importing one feature's model or service, reconsider whether its ownership is actually feature-local or whether a stable contract should be extracted.

## Practical review checks

- Is Shelf confined to the HTTP boundary?
- Is SQL confined to repositories or their data-access helpers?
- Does each operation have a traceable route → Handler → Service → Repository path?
- Are cross-feature dependencies explicit and owned at a suitable boundary?
- Does the dependency graph remain acyclic?
