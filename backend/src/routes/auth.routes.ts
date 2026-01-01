// routes/auth.routes.ts
import { Router } from "express";
import { login } from "../controllers/auth.controller";

const router = Router();

router.post("/login", login); // 🔓 무조건 열려 있어야 함

export default router;
