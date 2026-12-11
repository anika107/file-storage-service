import multer from "multer";
import { Client as MinioClient } from "minio";

export const minioEndpoint = process.env.MINIO_ENDPOINT!;
export const minioAccessKey = process.env.MINIO_ACCESS_KEY!;
export const minioSecretKey = process.env.MINIO_SECRET_KEY!;
export const minioBucket = process.env.MINIO_BUCKET ?? "file-storage";

export const upload = multer({
  dest: "/tmp",
  limits: { fileSize: 10 * 1024 * 1024 },
});

export const minio = new MinioClient({
  endPoint: minioEndpoint,
  accessKey: minioAccessKey,
  secretKey: minioSecretKey,
});
