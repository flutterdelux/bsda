# Development Workflow

This guide shows a practical feature sequence from scaffold to reviewed code. Exact options are in the [BSDA CLI docs](https://flutterdelux.github.io/bsda_cli/).

## 1. Create a workspace

```bash
bsda create orders_api
cd orders_api
```

For a disposable learning project, use `bsda create orders_api --example` and run the generated `.bsda/run.sh` once. The sample batch generates a notes CRUD feature and a migration stub; it is not an idempotent project refresh command.

## 2. Prepare schema

Copy `.env.example` to `.env`, configure a development PostgreSQL database, and create a migration stub:

```bash
bsda gen -m create_orders_table
```

Write and review the SQL in the generated migration file. Start PostgreSQL and apply it:

```bash
docker compose up -d postgres_db
bsda migrate
```

## 3. Generate an API sequence

Create a version and feature, then define the feature model and request model. Generate the operation with the required return/request combinations:

```bash
bsda gen --ver v1
bsda gen --ver v1 -f orders
bsda gen --ver v1 -f orders --model order --table orders \
  -p 'int:id' -p 'String:status'
bsda gen --seq get_order --act get --path "/orders/<id>" \
  -f orders --ver v1 --model order --req order_lookup_request
```

The request model must be in that feature. A return model is looked up in the feature first, then `lib/src/shared/models/`.

## 4. Review the generated diff

Check the Handler, Service, Repository, route wiring, imports, and SQL assumptions. Confirm authorization and tenant scope explicitly; the CLI does not infer them from names or paths. Add or adjust tests for successful and failing cases.

If model annotations require build outputs, run:

```bash
bsda drb
bsda fix-import
```

## 5. Test the operation

Start the service and run focused tests:

```bash
bsda serve
```

In another terminal, run its Hurl file if one was generated or authored:

```bash
bsda hurl --ver v1 -f orders
```

Also run unit/integration tests with `dart test`.

## 6. Seed non-secret reference data

Use `bsda gen --seed <name>` to create a named SQL seed stub, write non-secret reference/fixture SQL, then run `bsda seed`. Applied seeds are tracked once by filename. Password bootstrap/reset requires secure secret input and dynamic hashing in application code.

## 7. Reset only disposable databases

For a deliberate development reset, replay all migrations and seeds:

```bash
bsda migrate --fresh --seed
```

This drops all objects and data in PostgreSQL's `public` schema. Never use it against a database whose contents must be retained. Production mode requires an explicit `--force` override and should not be used as a routine workflow.
