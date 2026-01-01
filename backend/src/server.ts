// server.ts
import app from './app';
import { initializeDatabase } from './config/db';

const PORT = process.env.PORT || 4000;

async function startServer() {
  // 1️⃣ DB와 테이블 초기화
  await initializeDatabase();

  // 2️⃣ 서버 시작
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
