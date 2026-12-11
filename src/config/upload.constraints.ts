export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const MAX_FILE_MB = MAX_FILE_BYTES / (1024 * 1024);
export const ALLOWED_EXTENSIONS: readonly string[] = [
  "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx",
  "txt", "png", "jpg", "jpeg", "webp", "gif",
];
export const ALLOWED_MIME_TYPES: readonly string[] = [
  "application/pdf", "application/msword", "text/plain",
  "image/png", "image/jpeg", "image/webp", "image/gif",
];
