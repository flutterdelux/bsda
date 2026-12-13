---
layout: home

hero:
  name: "BSDA"
  text: "Backend Sequence Driven Architecture"
  tagline: "A sequence-centered architecture for building consistent Dart backends with Shelf."
  actions:
    - theme: brand
      text: Getting Started
      link: /getting-started
    - theme: alt
      text: Architecture Overview
      link: /architecture/architecture

features:
  - title: Sequence First
    details: Organize backend operations around an explicit Handler → Service → Repository flow.
  - title: Feature Oriented
    details: Keep the routes, behavior, persistence, and models for a capability together.
  - title: Discoverable Structure
    details: Use predictable API-version and feature boundaries that developers and tooling can navigate.
  - title: CLI Enabled
    details: Use bsda_cli to scaffold Shelf workspaces and generate repeatable sequence artifacts.
---

## What is BSDA?

**Backend Sequence Driven Architecture (BSDA)** is an architecture for Dart backend services. Its primary organizing idea is the **sequence**: an HTTP request is handled at the Handler boundary, coordinated by a Service, and fulfilled through a Repository that owns persistence access.

```text
HTTP request → Handler → Service → Repository → Database or external source
HTTP response ← Handler ← Service ← Repository ← result
```

BSDA favors explicit ownership, visible data flow, and repeatable project structure. The [`bsda_cli`](https://github.com/flutterdelux/bsda_cli) project scaffolds a Shelf backend and automates parts of this architecture.

## Start here

- [Getting Started](/getting-started) — create and run a backend with the CLI.
- [Architecture Overview](/architecture/architecture) — understand the boundaries and the sequence model.
- [Structure](/architecture/structure) — see how versions, features, shared components, and runtime files fit together.
- [Sequence Pattern](/architecture/sequence-pattern) — follow one operation end to end.

## Architecture contract and tooling status

This documentation defines the intended BSDA architecture. The CLI currently generates a practical subset of it. Pages distinguish architectural rules from generated behavior when they differ; consult the [CLI implementation notes](/architecture/structure#what-the-cli-generates) for the current scaffold boundary.
