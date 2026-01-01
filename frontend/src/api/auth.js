// src/api/auth.js
import axiosInstance from "./axiosInstance";

// 로그인 API
export const loginApi = async (username, password) => {
  const res = await axiosInstance.post("/auth/login", { username, password });
  return res.data; // { token, user }
};

// 보호 API 예시
export const getDashboardData = async () => {
  const res = await axiosInstance.get("/assets");
  return res.data;
};
