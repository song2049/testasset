// src/context/AuthContext.jsx
import { createContext, useState, useEffect } from "react";
import { getToken, setToken, removeToken } from "../utils/token";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setTokenState] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 새로고침 시 localStorage에서 토큰 읽어 로그인 상태 복원
  useEffect(() => {
    const storedToken = getToken();
    if (storedToken) {
      setTokenState(storedToken);
      setIsLoggedIn(true);
    }
  }, []);

  const login = (jwtToken) => {
    setToken(jwtToken);       // localStorage 저장
    setTokenState(jwtToken);  // Context state
    setIsLoggedIn(true);      // 로그인 상태 true
  };

  const logout = () => {
    removeToken();
    setTokenState(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ token, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
