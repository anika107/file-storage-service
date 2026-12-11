# file-storage-service

Private file upload/download service for authenticated users. Built with Express 5, TypeScript, PostgreSQL (via Prisma), and MinIO for object storage.

## Features

- JWT-based authentication
- File upload (max 10 MB) with MIME type and extension validation
- File metadata stored in PostgreSQL, file bytes stored in MinIO
- Owner-scoped access — users can only access their own files
- Permanent deletion of both metadata and object

## Tech Stack

| Layer | Technology |
|-------|------------|
| Language | TypeScript (`strict: true`) |
| Framework | Express.js 5 |
| ORM / DB | Prisma + PostgreSQL |
| Object Storage | MinIO (S3-compatible) |
| Validation | Multer (multipart uploads) |
| Auth | JSON Web Tokens (`jsonwebtoken`) |

## Architecture

The service follows a layered architecture: **routes → controllers → services → db**.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for design decisions and data flow.

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL running locally (or a `DATABASE_URL` pointing to a reachable instance)
- MinIO running locally (or reachable S3-compatible endpoint)

### Install

```bash
npm install
```

### Environment

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `DATABASE_URL` | PostgreSQL connection string | — |
| `JWT_SECRET` | Secret used to verify JWTs | — |
| `MINIO_ENDPOINT` | MinIO host | `localhost` |
| `MINIO_ACCESS_KEY` | MinIO access key | `minioadmin` |
| `MINIO_SECRET_KEY` | MinIO secret key | `minioadmin` |
| `MINIO_BUCKET` | MinIO bucket name | `file-storage` |
| `NODE_ENV` | Environment | `development` |
| `LOG_LEVEL` | Log level | `info` |
| `FILE_MAX_SIZE_MB` | Max upload size in megabytes | `10` |

### Database

```bash
npx prisma migrate dev
```

### Run

```bash
# Development (with watch + hot reload)
npm run dev

# Production
npm run build
npm start
```

The server listens on `PORT` (default `3000`).

## API

All file endpoints require a valid JWT in the `Authorization` header:

```
Authorization: Bearer <token>
```

### Health check

```
GET /health
```

Response: `{ "status": "ok" }`

### Upload a file

```
POST /files
Content-Type: multipart/form-data
```

Form field: `file` (the file to upload)

Responses:
- `201` — file created; body is the file record (id, filename, mime type, size, storage key, owner)
- `400` — no file provided or validation failed
- `401` — missing or invalid token

### Download file metadata

```
GET /files/:id
```

Responses:
- `200` — file record
- `404` — file not found or not owned by the caller
- `401` — missing or invalid token

### Delete a file

```
DELETE /files/:id
```

Responses:
- `204` — file deleted (both metadata and object removed)
- `404` — file not found or not owned by the caller
- `401` — missing or invalid token

## Allowed File Types

Extensions: `pdf`, `doc`, `docx`, `xls`, `xlsx`, `ppt`, `pptx`, `txt`, `png`, `jpg`, `jpeg`, `webp`, `gif`

MIME types: `application/pdf`, `application/msword`, `text/plain`, `image/png`, `image/jpeg`, `image/webp`, `image/gif`

Maximum file size: **10 MB**

## Project Structure

```
src/
├── config/          # db, env, storage, upload constraints
├── controllers/     # request handlers (parse → service → respond)
├── middlewares/     # auth, upload, error handling
├── repositories/    # data access (Prisma queries)
├── routes/          # route definitions
├── services/        # business logic (MinIO + DB orchestration)
├── types/           # Express type augmentations
├── utils/           # validation helpers, file utilities
└── server.ts        # app bootstrap
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with `tsx watch` |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled server from `dist/server.js` |
| `npm run lint` | Run ESLint over `src/**` |
| `npx tsc --noEmit` | Typecheck without emitting |

## License

Private — not published.
