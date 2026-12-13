# Foundations

This page defines the core terms used across BSDA documentation. It focuses on architectural responsibility rather than prescribing a package for every abstraction.

## Backend workspace

A backend workspace is one independently runnable/deployable Dart service. The CLI scaffold includes the HTTP server, environment configuration, versioned API source, shared runtime, migrations, seeds, and tests.

## API version

An API version is an external compatibility boundary, commonly named `v1`, mounted below a versioned prefix such as `/api/v1`. It owns the routes and feature composition for that contract version. A version is not a separate deployable service by default.

## Feature

A feature represents a cohesive backend capability, such as `auth`, `tenant`, or `note`. It groups its route handlers, services, repositories, and models so that an operation can be discovered from its business capability rather than by searching global layer folders.

## Sequence

A sequence is one operation's path through the backend:

```text
Route → Handler → Service → Repository → Data source
```

It describes the operation boundary from request to persistence and back. A sequence is not a folder or a fixed number of classes: its handler/service/repository methods are organized inside the owning feature.

## Models

A model is a typed representation exchanged between parts of a sequence or persisted by a feature. BSDA distinguishes models by purpose and naming, not by requiring a separate DTO/entity class for every operation:

- A **return model** represents data returned from a read or write operation.
- A **request model** represents validated input passed into a sequence.
- A **shared model** is a return model intentionally reused across features and placed at the shared boundary.

The CLI currently generates Freezed/JsonSerializable model source in a feature. Sequence generation resolves a return model from the feature first, then `lib/src/shared/models/`; request models must be in the feature. Models are not automatically safe to share merely because two features have similar fields.

## Shared

Shared contains components whose ownership is genuinely cross-feature or cross-version: database access, middleware, common response/error utilities, validators, environment helpers, and stable shared return models. Prefer the narrowest owner. A component used by only one feature normally belongs in that feature.

## Infrastructure and implementation

Shelf, PostgreSQL, GetIt, logging, SQL query details, and serialization libraries are implementation technology. Keep them at the boundary that needs them. In particular, Shelf request/response types belong in the Handler layer; database pool/query types belong in the Repository/shared database infrastructure.

## Result and error flow

A sequence may return a model, a list, or no payload. Expected application outcomes should be handled deliberately by the Service and translated to an HTTP result by the Handler. Persistence/driver exceptions should not be converted into success-shaped responses. The current CLI template includes shared exception and response helpers, but not every desired error mapping is automatically generated.
