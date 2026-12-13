# Structure Example

This example illustrates a small Shelf backend after creating `v1`, a `note` feature, and its models/sequences. It is illustrative, not a requirement that every backend use notes or the exact same number of files.

```text
notes_api/
├── .bsda/
│   ├── config.yaml
│   └── run.sh
├── bin/
│   ├── server.dart
│   ├── migrate.dart
│   ├── rm_migrate.dart
│   ├── seed.dart
│   └── rm_seed.dart
├── lib/src/
│   ├── shared/
│   │   ├── databases/
│   │   ├── di/
│   │   ├── errors/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── utils/
│   │   └── validators/
│   └── v1/
│       ├── v1.dart
│       ├── v1_injection.dart
│       ├── v1_router.dart
│       └── note/
│           ├── handlers/note_handler.dart
│           ├── services/note_service.dart
│           ├── repositories/note_repository.dart
│           └── models/
│               ├── note.dart
│               ├── note_create_request.dart
│               ├── note_update_request.dart
│               └── ...
├── migrations/
│   └── <timestamp>_create_notes_table.sql
├── seeds/
│   └── <seed_name>.sql
├── test/
│   ├── src/shared/...
│   └── hurl/v1/note.hurl
└── .env.example
```

## One operation in the example

For `POST /api/v1/notes`:

```text
v1_router
  └── note_handler.router.post('/notes', _createNote)
        └── NoteHandler._createNote(Request)
              ├── parse and validate note_create_request
              ├── NoteService.createNote(request)
              │     └── NoteRepository.createNote(request)
              │           └── parameterized INSERT into notes
              └── HTTP 201 response with the created note
```

The route/handler owns HTTP details, service owns the operation call, and repository owns SQL. The exact model and SQL behavior depends on the generated model properties and migration authored by the developer.

## Shared return model example

If `Currency` is intentionally shared between features, sequence generation for `--model currency` checks:

```text
lib/src/v1/<feature>/models/currency.dart
lib/src/shared/models/currency.dart
```

The feature file wins if both exist. In contrast, `--req currency_filter_request` is expected under the feature's `models/` directory. Shared fallback is currently only implemented for the return model.
