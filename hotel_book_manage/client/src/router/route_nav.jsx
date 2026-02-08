import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/client/Home.jsx';
import HotelList from '../pages/client/HotelList.jsx';
import Login from '../pages/client/Login.jsx';
import Register from '../pages/client/Register.jsx';
import HotelDetail from '../components/HotelDetail.jsx';
import HotelBoard from '../pages/client/HotelBoard.jsx';
import HotelEdit from '../pages/admin/merchant/HotelEdit.jsx';
import HotelManage from '../pages/admin/manager/HotelManage.jsx';
import HotelReview from '../pages/admin/merchant/HotelReview.jsx';
import { ProtectedRoute } from '../components/ProtectedRoute.jsx';
import App from '../App.jsx';

const Router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HotelBoard /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "HotelList", element: <HotelList /> },
      { path: "HotelDetail", element: <HotelDetail /> },
      { path: "HotelBoard", element: <ProtectedRoute component={HotelBoard} requiredRole={'admin'} /> },
      { path: "HotelEdit", element: <ProtectedRoute component={HotelEdit} requiredRole={'merchant'} /> },
      { path: "merchant/manage", element: <ProtectedRoute component={HotelManage} requiredRole={'merchant'} /> },
      { path: "admin/review", element: <ProtectedRoute component={HotelReview} requiredRole={'admin'} /> },
      { path: "*", element: <Home />}
    ]
  }
]);

export default Router;