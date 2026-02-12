import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/client/Home.jsx';
import HotelList from '../pages/client/HotelList.jsx';
import Login from '../components/Login.jsx';
import Register from '../components/Register.jsx';
import HotelDetail from '../components/HotelDetail.jsx';
import HotelBoard from '../pages/client/HotelBoard.jsx';
import HotelEdit from '../pages/merchant/HotelEdit.jsx';
import HotelManage from '../pages/manager/HotelManage.jsx';
import HotelReview from '../pages/merchant/HotelReview.jsx';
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
      { path: "HotelBoard", element: <ProtectedRoute component={HotelBoard} requiredRole={'user'} /> },
      { path: "HotelEdit", element: <ProtectedRoute component={HotelEdit} requiredRole={'merchant'} /> },
      { path: "manage", element: <ProtectedRoute component={HotelManage} requiredRole={'manager'} /> },
      { path: "review", element: <ProtectedRoute component={HotelReview} requiredRole={'merchant'} /> },
      { path: "*", element: <HotelBoard />}
    ]
  }
]);

export default Router;