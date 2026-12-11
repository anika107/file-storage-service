import { db } from "../config/db.ts";

export async function create(data: { ownerId: string; originalFilename: string; mimeType: string; sizeBytes: number; minioObjectKey: string }): Promise<unknown> {
  return db.file.create({ data: { ...data, ownerId: data.ownerId } });
}

export async function findByIdAndOwner(id: string, ownerId: string): Promise<{ minioObjectKey: string } | null> {
  return db.file.findFirst({ where: { id, ownerId } });
}

export async function deleteByIdAndOwner(id: string, ownerId: string): Promise<unknown> {
  return db.file.deleteMany({ where: { id, ownerId } });
}
