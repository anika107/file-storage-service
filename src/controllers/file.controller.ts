import type { Request, Response } from "express";
import { db } from "../config/db.ts";
import { uploadFile as uploadFileService } from "../services/file.service.ts";

async function findFileByIdAndOwner(id: string, ownerId: string) {
  return db.file.findFirst({ where: { id, ownerId } });
}

export const uploadFile = async (req: Request, res: Response) => {
  const ownerId = req.user.ownerId;
  const file = req.file;
  if (!file) return res.status(400).json({ error: "File is required" });
  const result = await uploadFileService(ownerId, file);
  return res.status(201).json(result);
};

export const downloadFile = async (req: Request<{ id: string }>, res: Response) => {
  const ownerId = req.user.ownerId;
  const { id } = req.params;
  const file = await findFileByIdAndOwner(id, ownerId);
  if (!file) return res.status(404).json({ error: "File not found" });
  return res.status(200).json(file);
};

export const deleteFile = async (req: Request<{ id: string }>, res: Response) => {
  const ownerId = req.user.ownerId;
  const { id } = req.params;
  const file = await findFileByIdAndOwner(id, ownerId);
  if (!file) return res.status(404).json({ error: "File not found" });
  await db.file.delete({ where: { id } });
  return res.status(204).end();
};
