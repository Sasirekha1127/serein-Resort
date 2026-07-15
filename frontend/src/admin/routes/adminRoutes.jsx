import Dashboard from '../pages/Dashboard';
import ManageRooms from '../pages/ManageRooms';
import AddRoom from '../pages/AddRoom';
import EditRoom from '../pages/EditRoom';
import AllBookings from '../pages/AllBookings';
import UsersList from '../pages/UsersList';
import Settings from '../pages/Settings';

/**
 * Route definitions for the Admin module. Consumed by the top-level
 * router in src/routes/AppRoutes.jsx.
 */
export const adminProtectedRoutes = [
  { path: '/admin/dashboard', element: <Dashboard /> },
  { path: '/admin/rooms', element: <ManageRooms /> },
  { path: '/admin/rooms/add', element: <AddRoom /> },
  { path: '/admin/rooms/edit/:id', element: <EditRoom /> },
  { path: '/admin/bookings', element: <AllBookings /> },
  { path: '/admin/users', element: <UsersList /> },
  { path: '/admin/settings', element: <Settings /> },
];
