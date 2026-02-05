import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from 'antd';

function Nav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  // 如果是在酒店列表页，隐藏导航栏以便直接展示列表界面
  if (location.pathname.toLowerCase().includes('hotellist')) return null;

  return (
    <nav className="flex items-center justify-between p-4 bg-gray-800 text-white">
      <div className="flex items-center gap-4">
        <Link to="/" className="hover:text-blue-400 transition-colors">首页</Link>
      </div>

      <div className="flex items-center gap-4">
        {!user && (
          <>
            <Link to="/login" className="hover:text-blue-400 transition-colors">登录</Link>
            <Link to="/register" className="hover:text-blue-400 transition-colors">注册</Link>
          </>
        )}

        {user && (
          <>
            <span className="text-sm">{user.username} ({user.role})</span>
            {user.role === 'merchant' && (
              <Link to="/merchant/manage" className="hover:text-blue-400 transition-colors">商户入口</Link>
            )}
            {user.role === 'admin' && (
              <Link to="/admin/review" className="hover:text-blue-400 transition-colors">管理员入口</Link>
            )}
            <Button type="link" onClick={() => { logout(); navigate('/'); }} className="text-white">登出</Button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Nav;