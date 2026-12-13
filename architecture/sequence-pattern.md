# Sequence Pattern

## What is a sequence?

A **sequence** is one backend operation traced through its architectural boundaries:

```text
HTTP route → Handler → Service → Repository → Database / external system
```

The result travels back through the Service to the Handler, which returns an HTTP response. The sequence is the central unit of implementation and review in BSDA: it lets a developer follow one capability without treating every layer as an unrelated global subsystem.

## Why sequence exists

The sequence standardizes how a backend operation is built:

- the HTTP boundary is visible;
- input and output responsibilities are separated from application behavior;
- persistence stays behind the Repository;
- code generation can add the same operation shape consistently;
- tests can cover each boundary and the complete HTTP behavior.

## Sequence dimensions

An HTTP action and an operation signature are related, but they are not the same dimension.

### HTTP action

The current CLI recognizes `get`, `post`, `put`, `patch`, and `delete`. These verbs map to Shelf router methods and common response conventions. The action alone does not determine the whole business behavior.

### Operation signature

The current generated sequence supports four shapes:

| Shape | Return model | Request model | Typical use |
| --- | --- | --- | --- |
| Void | No | No | Trigger an operation with no payload |
| Param | No | Yes | Submit input without a returned model |
| Return | Yes | No | Read or return a model |
| Return + Param | Yes | Yes | Apply input and return a model |

A `GET` requires a return model; `--list` also requires one. `POST`, `PUT`, and `PATCH` require a request model. A `DELETE` with a return model also requires request input for identifying/filtering the target. These are current CLI validation rules, not a claim that all business operations map mechanically to one HTTP verb.

## Runtime flow

```text
Shelf Router
  ↓ matches version and feature route
Handler
  ├── extracts path/query/body input
  ├── validates/constructs request model when applicable
  ├── invokes Service
  └── maps outcome to HTTP response/status
       ↓
Service
  ├── coordinates application behavior
  ├── applies operation rules
  └── invokes Repository
       ↓
Repository
  ├── executes persistence operation
  ├── maps records to/from models
  └── returns operation result
       ↓
Database or external data source
```

### 1. Routing

The application mounts a version router (for example `/api/v1`), which composes feature routes. The feature Handler registers the HTTP action and route path for each operation.

### 2. Handler

The Handler is the adapter between Shelf and the application operation. It reads the request, obtains path parameters, parses/validates request input, calls the Service, and constructs the HTTP response. It should not issue SQL.

### 3. Service

The Service is the operation entry point below HTTP. It coordinates the Repository and application decisions. Generated services delegate to repositories and can turn a missing single result into a not-found exception. Shelf types should not leak into Service signatures.

### 4. Repository

The Repository performs the data operation. In the current template it uses the shared `DatabaseClient` and PostgreSQL pool, builds parameterized SQL, and may map rows into generated models. It must not construct Shelf responses.

### 5. Response

The Handler maps the result to the shared response envelope/status. The generated examples commonly use 201 for POST, 200 for reads/updates, and 204 for a DELETE without a response model. Choose status and error behavior according to the endpoint contract; inspect the generated handler rather than assuming all endpoints use the example convention.

## Model path rules in the current CLI

- The optional return `--model` is searched in the feature's `models/` first, then `lib/src/shared/models/`.
- `--req` is always feature-local: `lib/src/<version>/<feature>/models/<request_model>.dart`.
- If a feature-local return model and shared model have the same name, the feature-local file is selected.

## Generation behavior

`bsda gen --seq` reads return/request model properties, injects a repository operation, a Service method, a Handler method and route, adds imports, then formats changed Dart files. `--hurl` additionally adds or replaces a `# @seq: <sequence>` block in the feature's Hurl file.

Duplicate methods/routes are generally skipped. Hurl blocks with the same sequence marker are replaced. Generation modifies several files in order; an error part-way through is not a transaction and can leave partial changes. Review the operation report and diff before retrying.

## Sequence review checklist

- Is the route inside the correct API version and feature?
- Does the Handler validate the complete transport input and return the intended HTTP status/envelope?
- Does the Service own application rules rather than route or SQL logic?
- Is SQL parameterized and isolated in the Repository?
- Are return/request models owned by the correct feature/shared boundary?
- Are missing data, invalid input, authorization, and persistence failures tested?
