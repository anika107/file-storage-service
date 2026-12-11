import multer from "multer";
import { ALLOWED_MIME_TYPES } from "../config/upload.constraints.ts";

export const upload = multer({
  dest: "/tmp", limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) return cb(new Error("Unsupported file type"));
    cb(null, true);
  },
});
export const uploadSingle = upload.single("file");
