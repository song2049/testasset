import express from 'express';
import cors from "cors";
import dotenv from 'dotenv';
import authRoutes from "./routes/auth.routes";
import assetRoutes from "./routes/asset.routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);      // 로그인/회원가입 등 인증 관련
app.use("/api/assets", assetRoutes);   // 자산 CRUD, authenticate 미들웨어 내부 적용


app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

export default app;
