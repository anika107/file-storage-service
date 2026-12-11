import type { Request, Response } from "express";
import { uploadFile as uploadFileService, listFiles as listFilesService, downloadFile as downloadFileService, deleteFile as deleteFileService } from "../services/file.service.ts";

interface ListFilesQuery {
  limit?: string;
  offset?: string;
}

export const uploadFile = async (req: Request, res: Response) => {
  const ownerId = req.user.ownerId;
  const file = req.file;
  if (!file) return res.status(400).json({ error: "File is required" });
  const result = await uploadFileService(ownerId, file);
  return res.status(201).json(result);
};

export const listFiles = async (req: Request<Record<string, string>, unknown, unknown, ListFilesQuery>, res: Response) => {
  const ownerId = req.user.ownerId;
  const parsedLimit = Number.parseInt(req.query.limit ?? "", 10);
  const limit = Number.isNaN(parsedLimit) ? 20 : Math.min(Math.max(parsedLimit, 1), 100);
  const parsedOffset = Number.parseInt(req.query.offset ?? "", 10);
  const offset = Number.isNaN(parsedOffset) ? 0 : Math.max(parsedOffset, 0);
  const files = await listFilesService(ownerId, limit, offset);
  return res.status(200).json(files);
};

export const downloadFile = async (req: Request<{ id: string }>, res: Response) => {
  const ownerId = req.user.ownerId;
  const { id } = req.params;
  const downloaded = await downloadFileService(id, ownerId);
  if (!downloaded) return res.status(404).json({ error: "File not found" });
  const { file, stream } = downloaded;
  res.setHeader("Content-Type", file.mimeType);
  res.setHeader("Content-Disposition", `attachment; filename="${file.originalFilename.replace(/"/g, "_")}"`);
  res.setHeader("Content-Length", String(file.sizeBytes));
  stream.once("error", (error) => {
    if (!res.headersSent) {
      res.status(500).json({ error: "Failed to download file" });
    } else {
      res.destroy(error instanceof Error ? error : new Error(String(error)));
    }
  });
  stream.pipe(res);
};

export const deleteFile = async (req: Request<{ id: string }>, res: Response) => {
  const ownerId = req.user.ownerId;
  const { id } = req.params;
  const deleted = await deleteFileService(id, ownerId);
  if (!deleted) return res.status(404).json({ error: "File not found" });
  return res.status(204).end();
};
