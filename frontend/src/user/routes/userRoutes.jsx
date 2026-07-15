import Home from '../pages/Home';
import Register from '../pages/Register';
import Login from '../pages/Login';
import Rooms from '../pages/Rooms';
import RoomDetails from '../pages/RoomDetails';
import Booking from '../pages/Booking';
import MyBookings from '../pages/MyBookings';
import Profile from '../pages/Profile';
import About from '../pages/About';

/**
 * Route definitions for the User module. Consumed by the top-level
 * router in src/routes/AppRoutes.jsx.
 */
export const userPublicRoutes = [
  { path: '/register', element: <Register /> },
  { path: '/login', element: <Login /> },
];

export const userProtectedRoutes = [
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/rooms', element: <Rooms /> },
  { path: '/rooms/:id', element: <RoomDetails /> },
  { path: '/rooms/:id/book', element: <Booking /> },
  { path: '/my-bookings', element: <MyBookings /> },
  { path: '/profile', element: <Profile /> },
];
