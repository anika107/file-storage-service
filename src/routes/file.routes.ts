import { Router } from "express";
import { uploadSingle } from "../middlewares/upload.middleware.ts";
import { authenticate } from "../middlewares/auth.middleware.ts";
import { listFiles, uploadFile, downloadFile, deleteFile } from "../controllers/file.controller.ts";

const router = Router();

router.post("/", uploadSingle, authenticate, uploadFile);
router.get("/", authenticate, listFiles);
router.get("/:id", authenticate, downloadFile);
router.delete("/:id", authenticate, deleteFile);
router.use((_req, res) => res.status(404).json({ error: "Not found" }));

export default router;
