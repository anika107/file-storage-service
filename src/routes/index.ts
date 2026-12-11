import { Router } from "express";
import fileRoutes from "./file.routes.ts";
const router = Router();
router.use("/files", fileRoutes);
router.get(
  "/health",
  (_req, res) => res.status(200).json({ status: "ok" })
);
router.use((_req, res) => res.status(404).json({ error: "Route not found" }));
export default router;
