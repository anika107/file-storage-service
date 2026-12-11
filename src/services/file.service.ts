import { db } from "../config/db.ts";
import { minio, minioBucket } from "../config/storage.ts";
import { create, findByIdAndOwner, deleteByIdAndOwner } from "../repositories/file.repository.ts";

export const uploadFile = async (ownerId: string, file: Express.Multer.File): Promise<unknown> => {
  const key = `${ownerId}/${crypto.randomUUID()}.${file.originalname.split(".").pop()}`;
  await minio.putObject(minioBucket, key, file.buffer);
  return create({ ownerId, originalFilename: file.originalname, mimeType: file.mimetype, sizeBytes: file.size, minioObjectKey: key });
};

export const deleteFile = async (id: string, ownerId: string): Promise<unknown> => {
  const file = await findByIdAndOwner(id, ownerId);
  if (!file) throw new Error("File not found");
  await minio.removeObject(minioBucket, file.minioObjectKey);
  return deleteByIdAndOwner(id, ownerId);
};
