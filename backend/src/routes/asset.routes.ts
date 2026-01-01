// routes/asset.routes.ts
import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import {
  createAsset,
  getAssets,
  getAssetById,
  updateAsset,
  deleteAsset
} from "../controllers/asset.controller";

const router = Router();

router.use(authenticate); // JWT 필요 // ✅ 여기만 있어야 함

router.post("/", createAsset);
router.get("/", getAssets);
router.get("/:id", getAssetById);
router.put("/:id", updateAsset);
router.delete("/:id", deleteAsset);

export default router;