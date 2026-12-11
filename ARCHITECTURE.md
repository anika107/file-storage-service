# Architecture

## Goal
Private file upload/download service for authenticated users.

## Components
- Express + TypeScript API: authentication, validation, authorization, streaming.
- PostgreSQL: users and file metadata; never raw file content.
- MinIO: private objects, encrypted at rest in production.

## Data flow
1. User authenticates and receives a JWT.
2. Authenticated user uploads an allowed file (maximum 10 MB).
3. API validates it, stores bytes in MinIO, and stores metadata in PostgreSQL.
4. Every file query includes the authenticated owner ID.
5. Deletion removes both metadata and object permanently.

## V1 boundaries
Allowed: PDF, DOC/DOCX, XLS/XLSX, PPT/PPTX, TXT, PNG, JPG/JPEG, WEBP, GIF.
Excluded: sharing, folders, versioning, recovery, public links, virus scanning.
