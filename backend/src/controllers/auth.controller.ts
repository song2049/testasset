import { Request, Response } from "express";
import { pool } from "../config/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const login = async (req: Request, res: Response) => {
    try {
        const { username, password } = req.body;
        console.log("LOGIN BODY:", req.body);

        const [rows]: any = await pool.query(
            "SELECT * FROM users WHERE username = ?",
            [username]
        );

        // 1️⃣ 계정 존재 여부 먼저
        if (rows.length === 0) {
            return res.status(401).json({ message: "계정 없음" });
        }

        const user = rows[0];

        // 2️⃣ 비밀번호 설정 여부
        if (!user.password_hash) {
            return res.status(400).json({
                message: "비밀번호가 설정되지 않은 계정입니다"
            });
        }

        // 3️⃣ 비밀번호 검증
        const match = await bcrypt.compare(password, user.password_hash);
        if (!match) {
            return res.status(401).json({ message: "비밀번호 오류" });
        }

        // 4️⃣ 토큰 발급
        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET as string,
            { expiresIn: "8h" }
        );

        res.json({
            token,
            user: {
                id: user.id,
                username: user.username,
                role: user.role
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "로그인 실패" });
    }
};
