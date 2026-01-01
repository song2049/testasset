import { Request, Response } from "express";
import { pool } from "../config/db";

/**
 * 자산 생성
 */
export const createAsset = async (req: Request, res: Response) => {
  try {
    const {
      vendor,
      vendor_logo,
      product_name,
      license_type,
      license_custom_value,
      quantity,
      purchase_date,
      expire_date,
      maintenance_end,
      unit_price,
      currency,
      supplier,
      note
    } = req.body;

    // 1️⃣ 필수값 검증
    if (!vendor || !product_name || !license_type) {
      return res.status(400).json({ message: "필수 값 누락" });
    }

    // 2️⃣ 서버에서 금액 계산 (신뢰성)
    const total_price =
      unit_price && quantity ? unit_price * quantity : null;

    const sql = `
      INSERT INTO software_assets
      (
        vendor,
        vendor_logo,
        product_name,
        license_type,
        license_custom_value,
        quantity,
        purchase_date,
        expire_date,
        maintenance_end,
        unit_price,
        total_price,
        currency,
        supplier,
        note
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await pool.query(sql, [
      vendor,
      vendor_logo ?? null,
      product_name,
      license_type,
      license_custom_value ?? null,
      quantity ?? null,
      purchase_date ?? null,
      expire_date ?? null,
      maintenance_end ?? null,
      unit_price ?? null,
      total_price,
      currency ?? "KRW",
      supplier ?? null,
      note ?? null
    ]);

    res.status(201).json({ message: "자산 등록 완료" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "자산 등록 실패" });
  }
};

/**
 * 자산 목록 조회
 */
export const getAssets = async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM software_assets ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "목록 조회 실패" });
  }
};

/**
 * 단일 자산 조회
 */
export const getAssetById = async (req: Request, res: Response) => {
  try {
    const [rows]: any = await pool.query(
      "SELECT * FROM software_assets WHERE id = ?",
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "자산 없음" });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: "조회 실패" });
  }
};

/**
 * 자산 수정
 */
export const updateAsset = async (req: Request, res: Response) => {
  try {
    const {
      vendor,
      vendor_logo,
      product_name,
      license_type,
      license_custom_value,
      quantity,
      purchase_date,
      expire_date,
      maintenance_end,
      unit_price,
      currency,
      supplier,
      note
    } = req.body;

    const total_price =
      unit_price && quantity ? unit_price * quantity : null;

    await pool.query(
      `
      UPDATE software_assets SET
        vendor = ?,
        vendor_logo = ?,
        product_name = ?,
        license_type = ?,
        license_custom_value = ?,
        quantity = ?,
        purchase_date = ?,
        expire_date = ?,
        maintenance_end = ?,
        unit_price = ?,
        total_price = ?,
        currency = ?,
        supplier = ?,
        note = ?
      WHERE id = ?
      `,
      [
        vendor,
        vendor_logo ?? null,
        product_name,
        license_type,
        license_custom_value ?? null,
        quantity ?? null,
        purchase_date ?? null,
        expire_date ?? null,
        maintenance_end ?? null,
        unit_price ?? null,
        total_price,
        currency ?? "KRW",
        supplier ?? null,
        note ?? null,
        req.params.id
      ]
    );

    res.json({ message: "수정 완료" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "수정 실패" });
  }
};

/**
 * 자산 삭제
 */
export const deleteAsset = async (req: Request, res: Response) => {
  try {
    await pool.query(
      "DELETE FROM software_assets WHERE id = ?",
      [req.params.id]
    );
    res.json({ message: "삭제 완료" });
  } catch (err) {
    res.status(500).json({ message: "삭제 실패" });
  }
};
