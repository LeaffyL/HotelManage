import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute：受保护的路由组件
 * @param {React.Component} component - 要渲染的页面组件
 * @param {string} requiredRole - 访问所需的角色（可选）
 *   - 如果不提供，仅需要登录即可访问
 *   - 如果提供（如 'merchant' 或 'admin'），则需要相应角色才能访问
 */
export const ProtectedRoute = ({ component: Component, requiredRole = null }) => {
  const { user, loading } = useAuth();

  // 还在初始化中，显示加载状态
  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>加载中...</div>;
  }

  // 用户未登录，重定向到登录页
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 如果指定了必需角色，检查当前用户角色是否匹配
  if (requiredRole && user.role !== requiredRole) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>
        <h2>403 - 无权访问</h2>
        <p>您没有权限访问此页面</p>
      </div>
    );
  }

  // 所有检查通过，渲染目标组件
  return <Component />;
};
