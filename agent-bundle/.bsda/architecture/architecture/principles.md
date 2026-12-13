# BSDA Principles

These principles are the decision rules behind the BSDA structure. They describe the intended architecture; the CLI's generator coverage is noted where relevant.

## 1. Sequence first

Make each request's path explicit: **Handler → Service → Repository**. A reader should be able to trace the route, input, operation, persistence, and output without discovering hidden work in unrelated utilities.

## 2. Feature-oriented ownership

Group operations by backend capability within an API version. A feature should keep its related handlers, services, repositories, and local models together rather than splitting the entire codebase into global `handlers/`, `services/`, and `repositories/` trees.

## 3. One transport boundary

The Handler owns HTTP concerns: Shelf request objects, route parameters, body parsing, transport validation, status codes, and response envelopes. Do not pass Shelf `Request` or `Response` objects into Service or Repository code.

## 4. Services coordinate behavior

Services express the work an operation performs and coordinate one or more repositories or external collaborators. They are the appropriate home for application/business decisions shared by endpoints. Do not put SQL in a Handler or route callback.

## 5. Repositories own data access

Repositories own persistence operations, query construction, data-source interaction, and mapping between stored records and models. They do not decide HTTP status codes or parse transport payloads.

## 6. Dependencies move toward infrastructure

The normal call chain moves inward from router/Handler to Service to Repository and infrastructure. Lower-level data access must not import or call upward into HTTP handlers. Keep dependency direction visible even when concrete dependency injection is used.

## 7. Versions are compatibility boundaries

Keep externally incompatible route or payload contracts separated by API version. Do not create a new version solely because an internal implementation changes.

## 8. Share by ownership, not convenience

A component belongs in `shared/` only when multiple features genuinely use it and it has a clear cross-feature owner. Prefer feature-local models and behavior by default. The current CLI permits shared return-model lookup; it does not share request models across features.

## 9. Separate schema from data

Migrations describe ordered schema changes (DDL). Seed files hold repeatable, non-secret reference or fixture data and are tracked separately. Password bootstrap/reset must use application-side logic with secret input and dynamic password hashing, not committed SQL credentials.

## 10. Authorize at explicit boundaries

Identify identity, role, tenant scope, and permission requirements in routing/middleware/service policy. A URL namespace can clarify authority, but it does not replace authorization checks.

## 11. Make behavior testable

Keep parsing/HTTP behavior, application decisions, and persistence effects separable enough to test at their respective boundaries. Include a test for successful behavior and for invalid input, missing data, and failure paths.

## 12. Automate conventions; review generated code

Consistent names and file locations make scaffolding deterministic. CLI generation accelerates the normal sequence, but generated code remains source code: review the diff, SQL, authorization, and error behavior before shipping.
