import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function UserLayout() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  // Show Navbar only on the three main public pages
  const NAVBAR_PAGES = ['/', '/about', '/rooms'];
  const showNavbar = NAVBAR_PAGES.includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-ivory-50">
      {showNavbar && <Navbar />}
      <main className="flex-1">
        <Outlet />
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}
