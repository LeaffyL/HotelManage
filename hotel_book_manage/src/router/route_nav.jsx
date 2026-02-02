import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/client/Home.jsx';
import HotelList from '../pages/client/HotelList.jsx';
import Login from '../pages/client/Login.jsx';
import HotelDetail from '../components/HotelDetail.jsx';
import HotelBoard from '../pages/admin/HotelBoard.jsx';
import HotelEdit from '../pages/admin/HotelEdit.jsx';
import App from '../App.jsx';

const Router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "HotelList", element: <HotelList /> },
      { path: "HotelDetail", element: <HotelDetail /> },
      { path: "HotelBoard", element: <HotelBoard /> },
      { path: "HotelEdit", element: <HotelEdit /> },
      { path: "*", element: <Home />}
    ]
  }
]);

export default Router;