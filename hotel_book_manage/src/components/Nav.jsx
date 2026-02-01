import { Link } from 'react-router-dom';

function Nav() {
  const routes = [
    { path: '/', name: '首页' },
    { path: '/login', name: '登录' },
    { path: '/HotelList', name: '列表' },
    { path: '/Detail', name: '详情' },
    { path: '/HotelBoard', name: '看板' },
    { path: '/HotelEdit', name: '编辑' },
  ];

  return (
    <nav className="flex gap-4 p-4 bg-gray-800 text-white">
      {routes.map(route => (
        <Link 
          key={route.path} 
          to={route.path} 
          className="hover:text-blue-400 transition-colors"
        >
          {route.name}
        </Link>
      ))}
    </nav>
  );
}

export default Nav;