import React, { createContext, useContext, useState, useEffect } from 'react';

// 创建 AuthContext
const AuthContext = createContext();

// AuthProvider 组件：包装整个应用，提供认证状态
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // 当前登录用户信息
  const [loading, setLoading] = useState(true); // 初始化时是否正在加载

  // 组件挂载时，从 localStorage 恢复用户状态
  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (auth) {
      try {
        const userData = JSON.parse(auth);
        setUser(userData);
      } catch (error) {
        console.error('Failed to parse auth:', error);
        localStorage.removeItem('auth');
      }
    }
    setLoading(false);
  }, []);

  // 登录函数
  const login = (username, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find(
      (u) => u.username === username && u.password === password
    );
    if (foundUser) {
      const userData = { username: foundUser.username, role: foundUser.role };
      setUser(userData);
      localStorage.setItem('auth', JSON.stringify(userData));
      return { success: true, user: userData };
    }
    return { success: false, error: '账号或密码错误' };
  };

  // 注册函数
  const register = (username, password, role) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find((u) => u.username === username)) {
      return { success: false, error: '用户名已存在' };
    }
    const newUser = { username, password, role };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return { success: true, user: newUser };
  };

  // 登出函数
  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth');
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
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
