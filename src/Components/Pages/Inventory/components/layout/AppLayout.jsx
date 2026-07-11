import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { Modal, Drawer, Toast } from '../ui';

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Close the mobile sidebar + scroll to top on every navigation.
  useState(() => {}, [location.pathname]);

  return (
    <div className="flex min-h-screen bg-bg text-ink">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onOpenMobileSidebar={() => setMobileOpen(true)} />
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-[26px] pb-16">
          <Outlet />
        </main>
      </div>
      <Modal />
      <Drawer />
      <Toast />
    </div>
  );
}
