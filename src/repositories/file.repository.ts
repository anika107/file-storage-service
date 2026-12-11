import { db } from "../config/db.ts";

export interface FileRecord {
  id: string;
  ownerId: string;
  originalFilename: string;
  mimeType: string;
  sizeBytes: number;
  minioObjectKey: string;
  createdAt: Date;
  updatedAt: Date;
}

export async function create(data: { ownerId: string; originalFilename: string; mimeType: string; sizeBytes: number; minioObjectKey: string }): Promise<FileRecord> {
  return db.file.create({ data: { ...data, ownerId: data.ownerId } });
}

export async function findByIdAndOwner(id: string, ownerId: string): Promise<FileRecord | null> {
  return db.file.findFirst({ where: { id, ownerId } });
}

export async function findManyByOwner(ownerId: string, limit: number, offset: number): Promise<FileRecord[]> {
  return db.file.findMany({ where: { ownerId }, orderBy: { createdAt: "desc" }, take: limit, skip: offset });
}

export async function deleteByIdAndOwner(id: string, ownerId: string): Promise<unknown> {
  return db.file.deleteMany({ where: { id, ownerId } });
}
