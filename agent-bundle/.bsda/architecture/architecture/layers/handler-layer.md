# Handler Layer

The Handler is the HTTP adapter for one feature's routes. In the current scaffold it uses Shelf and Shelf Router.

## Responsibilities

A Handler is responsible for:

- declaring feature routes and connecting each route to a handler method;
- reading path parameters and transport-level request data;
- parsing request bodies and validating them against expected input;
- constructing or passing typed request models;
- invoking the corresponding Service operation;
- translating results and known errors into HTTP status codes and response envelopes.

A Handler is not responsible for:

- SQL or direct database access;
- coordinating complex application workflows across repositories;
- owning persistence rules;
- acting as a global router or version composition root.

## Typical structure

```text
lib/src/v1/<feature>/handlers/<feature>_handler.dart
```

The generated Handler receives the feature Service through constructor injection and exposes a `Router`. A generated method commonly receives a Shelf `Request`, parses input if required, calls the Service, and returns a Shelf `Response` through shared response helpers.

## Input and validation

Keep validation at the transport boundary for malformed or structurally invalid input: malformed JSON, unknown fields, missing required fields, invalid path values, and invalid formats. Business invariants that require application context belong in the Service or a dedicated policy the Service invokes.

Do not treat generated validation as a complete domain policy. The CLI generates validation for supported request model fields but does not infer every business rule or authorization requirement.

## Responses and errors

The Handler owns HTTP status and response envelope selection. It should not expose raw database exceptions. Convert known application outcomes consistently; unexpected infrastructure failures should be logged and mapped by the shared error middleware without leaking sensitive internals.

## Dependencies

Allowed: Shelf, request/response models, validators, the feature Service, and shared HTTP response/error helpers.

Avoid: repository classes, SQL/Postgres imports, database client/pool, or dependencies on another feature's private Handler.

## Tests

Test Handler behavior at the HTTP boundary: valid request, malformed input, validation failure, not-found result, authorization failure, and expected status/body. Hurl can test the running API end to end; focused unit tests should not require a live database when the behavior can be tested through a Service dependency.
