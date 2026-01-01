// src/api/axiosInstance.js
import axios from "axios";
import { getToken } from "../utils/token";

const axiosInstance = axios.create({
  baseURL: "http://localhost:4000/api", // 서버 API 기본 경로
});

// 요청 시 토큰 자동 첨부
axiosInstance.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default axiosInstance;
