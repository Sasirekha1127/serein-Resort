import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import AdminTopbar from '../components/AdminTopbar';

const TITLES = {
  '/admin/dashboard': 'Dashboard',
  '/admin/rooms': 'Manage Rooms',
  '/admin/rooms/add': 'Add Room',
  '/admin/bookings': 'All Bookings',
  '/admin/users': 'Users',
  '/admin/settings': 'Settings',
};

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const title = TITLES[location.pathname] || 'Admin';

  return (
    <div className="min-h-screen flex bg-ivory-100">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 min-w-0">
        <AdminTopbar onMenuClick={() => setSidebarOpen(true)} title={title} />
        <main className="p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
