import { ALLOWED_EXTENSIONS, ALLOWED_MIME_TYPES, MAX_FILE_BYTES } from "../config/upload.constraints.ts";

export function validateFile(filename: string, mimeType: string, size: number): string | null {
  if (!filename) return "Filename is required";
  if (size > MAX_FILE_BYTES) return "File exceeds 10 MB limit";
  if (size === 0) return "File is empty";
  
  const ext = filename.split(".").pop()?.toLowerCase();
  if (!ext || !ALLOWED_EXTENSIONS.includes(ext)) return "Unsupported file extension";
  if (!ALLOWED_MIME_TYPES.includes(mimeType)) return "Unsupported MIME type";
  return null;
}
