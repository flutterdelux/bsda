# Migrations & Seeds

Migrations and seeds have separate purposes and tracking tables in the current BSDA backend template.

## Migrations: schema lifecycle

Keep DDL and structural changes in timestamped files under `migrations/`:

```text
migrations/20261213093000_create_orders_table.sql
```

Generate a stub with `bsda gen -m create_orders_table`, write/review its SQL, then run `bsda migrate`. The generated runner sorts file names, skips files recorded in `schema_migrations`, and applies each file with its tracking insert in one transaction.

After an applied migration, do not edit it as if it will replay. Add a forward migration to correct or evolve a deployed schema. `bsda rm -m` checks the database and refuses to delete a migration already recorded as applied.

## Seeds: non-secret data setup

Put named SQL data setup files under `seeds/`:

```bash
bsda gen --seed reference_statuses
# Edit seeds/reference_statuses.sql
bsda seed
```

The runner sorts seed files, skips names recorded in `database_seeds`, and runs each SQL file together with its tracking record transactionally. `bsda rm --seed` refuses to remove a seed already recorded as applied. Treat a seed as an immutable, one-time operation; use a new corrective seed for later changes.

Seeds are suitable for non-secret reference data or fixtures. Do not commit user passwords, API keys, or password hashes into SQL. Initial administrator creation and password reset need application-side logic that obtains secrets securely and hashes passwords dynamically.

For example, bootstrap the first `platform_admin` through an application-side `DatabaseSeed.seed()` routine that checks for an existing identity and hashes a securely supplied password. Keep that operation separate from the CLI's tracked SQL seed runner. Password reset should use an authenticated management flow or a dedicated secure operational command, not a new migration or committed SQL seed.

## Fresh development reset

```bash
bsda migrate --fresh --seed
```

The `--fresh` option drops and recreates the entire PostgreSQL `public` schema, then migrations are replayed. `--seed` runs pending seeds after migrations. This destroys all schema objects and data in `public`, including tracking tables and any extensions installed there. Use only on a database intended to be discarded/rebuilt.

If `.env` sets `IS_PROD=true`, the generated runner rejects `--fresh` unless `--force` is explicitly supplied. This is a guardrail, not an approval process. Do not use the reset workflow against production data.

## Deployment guidance

A production deployment should explicitly coordinate schema migration, seed requirements, and application rollout. The generated server also runs pending migrations on startup by default; decide whether that coupling is appropriate for the deployment. Ensure only one controlled migration process runs during a release and use database backups/recovery procedures independently of the CLI.
