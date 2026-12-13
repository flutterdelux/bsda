# Getting Started

This guide uses the `bsda_cli` scaffold to create a Shelf backend and walk through one generated feature sequence.

## Requirements

- Dart SDK compatible with the version required by [`bsda_cli`](https://pub.dev/packages/bsda_cli).
- PostgreSQL for database-backed operations.
- Docker is optional if you use the generated Docker setup.
- Hurl is required only when running the generated API tests.

## Install the CLI

```bash
dart pub global activate bsda_cli
bsda --version
```

Ensure Dart's pub cache `bin` directory is on your `PATH` if the `bsda` command is not found.

## Scaffold and generate the example

The `--example` option puts a sequence of generation commands in `.bsda/run.sh`:

```bash
bsda create notes_api --example
cd notes_api
bsda run
```

The batch generates an API version, a `note` feature, models, CRUD sequences, Hurl request examples, and a migration stub. It is designed to run once on a fresh workspace; rerunning it encounters existing version/feature artifacts.

## Configure and migrate the database

Edit the generated `migrations/*_create_notes_table.sql` file and add the `notes` table definition. Then start PostgreSQL and apply migrations:

```bash
docker compose up -d postgres_db
bsda migrate
```

Schema changes belong in migration files. `bsda gen -m` creates only a timestamped SQL file with a comment header; it does not invent the SQL schema.

## Run and test the API

Start the server in one terminal:

```bash
bsda serve
```

From another terminal, at the backend root, run the generated feature tests:

```bash
bsda hurl --ver v1 -f note
```

The Hurl tests are generated during `bsda run`; `bsda hurl` does not start the server or create test files.

## Explore the generated sequence

Inspect the generated `note` feature under `lib/src/v1/note/`:

- `handlers/` receives Shelf requests, validates input, invokes the service, and builds HTTP responses.
- `services/` coordinates each operation and delegates to its repository.
- `repositories/` performs PostgreSQL queries and maps results to models.
- `models/` contains generated Freezed/JsonSerializable model definitions.

Read [Architecture Overview](/architecture/architecture), [Sequence Pattern](/architecture/sequence-pattern), and the [CLI command reference](https://flutterdelux.github.io/bsda_cli/docs/commands) for the architecture contract and exact generator behavior.
