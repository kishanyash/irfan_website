import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';

const TITLES = [
  { prefix: '/admin/products', label: 'Models' },
  { prefix: '/admin/quotes', label: 'Quotes' },
  { prefix: '/admin/employees', label: 'Employees' },
  { prefix: '/admin/attendance', label: 'Attendance' },
  { prefix: '/admin/salary', label: 'Salary' },
  { prefix: '/admin', label: 'Dashboard' },
];

export default function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const title = TITLES.find((t) => pathname.startsWith(t.prefix))?.label ?? 'Admin';

  return (
    <div className="min-h-screen bg-brand-mist flex">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar title={title} onMenuClick={() => setMenuOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
