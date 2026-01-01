// backend/src/config/db.ts
import mysql from "mysql2/promise";
import dotenv from "dotenv";
import path from "path";

// __dirname 기준으로 절대 경로 지정
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

console.log("DB CONFIG:", {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
});

export const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  user: process.env.DB_USER || "suadmin",
  password: process.env.DB_PASSWORD || "admin12#",
  database: process.env.DB_NAME || "asset_db",
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
});

// 초기화 함수
export async function initializeDatabase() {
  try {
    // 먼저 비밀번호 기반으로 시도
    const rootUser = process.env.ROOT_DB_USER || "root";
    const rootConfigByPass = {
      host: process.env.DB_HOST || "127.0.0.1",
      user: rootUser,
      password: process.env.ROOT_DB_PASSWORD || undefined,
      database: "",
      port: Number(process.env.DB_PORT) || 3306,
      multipleStatements: true,
    } as any;

    let rootConnection;
    try {
      rootConnection = await mysql.createConnection(rootConfigByPass);
    } catch (err: any) {
      console.warn("Root connection with password failed, attempting socket fallback:", err && err.code);
      // 소켓 경로로 폴백
      const socketPath = process.env.DB_SOCKET || "/var/run/mysqld/mysqld.sock";
      rootConnection = await mysql.createConnection({
        user: rootUser,
        socketPath,
        multipleStatements: true,
      } as any);
    }

    // DB 존재하지 않으면 생성
    await rootConnection.query(
      `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`
    );

    // suadmin 계정에 권한 부여
    await rootConnection.query(`
      GRANT ALL PRIVILEGES ON \`${process.env.DB_NAME}\`.* TO 'suadmin'@'localhost';
      GRANT ALL PRIVILEGES ON \`${process.env.DB_NAME}\`.* TO 'suadmin'@'127.0.0.1';
      FLUSH PRIVILEGES;
    `);

    // DB 선택 후 테이블 생성
    await rootConnection.query(`USE \`${process.env.DB_NAME}\`;`);

    await rootConnection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await rootConnection.query(`
      CREATE TABLE IF NOT EXISTS posts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        content TEXT,
        user_id INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      );
    `);

    console.log("✅ Database and tables initialized successfully!");
    await rootConnection.end();
  } catch (error) {
    console.error("❌ Failed to initialize database:", error);
    process.exit(1); // 초기화 실패 시 서버 종료
  }
}
