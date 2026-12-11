# Working Agreement

## Tech stack
- Language: TypeScript (`strict: true`)
- Framework: Express.js 5
- ORM/DB: Prisma (PostgreSQL + MinIO)
- Layering: routes → controllers → services → db

## Incremental implementation
- Write exactly 10 lines of implementation code only when the user says `next`.
- Before each increment, state the file and the concept being introduced.
- After each increment, explain the new lines and suggest one small thing to inspect.
- Do not skip ahead, refactor unrelated code, or install dependencies without asking.

## Quality rules
- Preserve user changes.
- Keep secrets in environment variables; never commit them.
- Favor simple, readable TypeScript.
- Run only focused checks appropriate to the completed increment.

## TypeScript conventions
- Use `import type` for type-only imports (`Request`, `Response`).
- Type `req.params` explicitly: `Request<{ id: string }>` instead of implicit `any`.
- Make `req.user` required via global Express type augmentation (`src/types/express.d.ts`); do not use `req.user!` non-null assertions.
- Do not prefix a used parameter with `_` (e.g. `_req`).
- Add explicit return types on exported helpers and services.
- No `any`; no contradictory patterns like `x?.y!`.

## Formatting conventions
- One statement per line.
- Use early returns for guard clauses.
- Consistent response status codes: `201` create, `204` delete with `.end()`, `404` not found, `400` bad input.
- Always `return` after `res.json()` / `res.end()` so execution does not continue past a response.

## Express conventions
- Express 5: async rejections are auto-forwarded to the error middleware — do not add `asyncHandler` wrappers.
- Controllers: parse the request, call a service, send the response.
- Helpers return data; handlers own all response logic. Do not send responses from inside helpers.
- Do not swallow errors with empty `try/catch`; let them reach the error middleware.

## Layering conventions
- Routes → controllers → services → db.
- If some handlers call a service and others query the DB directly, flag the inconsistency. Only move logic into services if explicitly allowed.

## Commands
- Typecheck: `npx tsc --noEmit`

## Documentation
Update `ARCHITECTURE.md` when a design decision changes and `SKILL.md` when a reusable workflow changes.
