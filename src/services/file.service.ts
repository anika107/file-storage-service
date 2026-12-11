import type { Readable } from "node:stream";
import { minio, minioBucket } from "../config/storage.ts";
import { create, findByIdAndOwner, findManyByOwner, deleteByIdAndOwner } from "../repositories/file.repository.ts";
import type { FileRecord } from "../repositories/file.repository.ts";

export const uploadFile = async (ownerId: string, file: Express.Multer.File): Promise<unknown> => {
  const key = `${ownerId}/${crypto.randomUUID()}.${file.originalname.split(".").pop()}`;
  await minio.putObject(minioBucket, key, file.buffer);
  return create({ ownerId, originalFilename: file.originalname, mimeType: file.mimetype, sizeBytes: file.size, minioObjectKey: key });
};

export interface DownloadedFile {
  file: FileRecord;
  stream: Readable;
}

export const downloadFile = async (id: string, ownerId: string): Promise<DownloadedFile | null> => {
  const file = await findByIdAndOwner(id, ownerId);
  if (!file) return null;
  const stream = await minio.getObject(minioBucket, file.minioObjectKey);
  return { file, stream };
};

export const deleteFile = async (id: string, ownerId: string): Promise<boolean> => {
  const file = await findByIdAndOwner(id, ownerId);
  if (!file) return false;
  await minio.removeObject(minioBucket, file.minioObjectKey);
  await deleteByIdAndOwner(id, ownerId);
  return true;
};

export const listFiles = async (ownerId: string, limit: number, offset: number): Promise<FileRecord[]> => {
  return findManyByOwner(ownerId, limit, offset);
};
