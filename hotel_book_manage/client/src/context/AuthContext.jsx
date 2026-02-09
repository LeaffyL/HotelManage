import React, { createContext, useContext, useState, useEffect } from "react";
import request from "../api/request";

// 创建 AuthContext
const AuthContext = createContext();

// AuthProvider 组件：包装整个应用，提供认证状态
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // 当前登录用户信息
  const [loading, setLoading] = useState(true); // 初始化时是否正在加载

  // 组件挂载时，从 localStorage 恢复用户状态
  useEffect(() => {
    const user = localStorage.getItem("user_token");
    if (user) {
      try {
        const userData = JSON.parse(user);
        setUser(userData);
      } catch (error) {
        console.error("Failed to parse auth:", error);
        localStorage.removeItem("user_token");
      }
    }
    setLoading(false);
  }, []);

  // 登录函数
  const login = async (user_name, password) => {
    try {
      const res = await request.post("/user/login", {
        user_name,
        password
      });
      setUser(res.user);
      return { success: res.success, message: res.message, user: res.user, token: res.token};
    } catch (error) {
      console.error("登录失败，服务器内部出错：", error);
      return {
        success: false,
        error: error.response?.data?.message || "服务器连接失败",
      };
    }
  };

  // 注册函数
  const register = async (user_name, password, role) => {
    try {
      const res = await request.post("/user/register", {
        user_name,
        password,
        role,
      });
      return { success: res.success, message: res.message };
    } catch (error) {
      console.error("注册失败，服务器内部出错：", error);
      return {
        success: false,
        error: error.response?.data?.message || "服务器连接失败",
      };
    }
  };

  // 登出函数
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user_token");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 自定义 hook：使用认证上下文
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
