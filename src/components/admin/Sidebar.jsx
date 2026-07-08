import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Lock, Mail, Users, Calendar, Wallet, X } from '../Icons.jsx';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Models', icon: Lock },
  { to: '/admin/quotes', label: 'Quotes', icon: Mail },
  { to: '/admin/employees', label: 'Employees', icon: Users },
  { to: '/admin/attendance', label: 'Attendance', icon: Calendar },
  { to: '/admin/salary', label: 'Salary', icon: Wallet },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-brand-navy text-white flex flex-col transition-transform duration-200 lg:translate-x-0 lg:static lg:z-auto ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <img src="/logo.jpg" alt="" className="w-8 h-8 rounded-md object-contain" />
            <div className="leading-tight">
              <div className="font-display font-bold text-[15px] tracking-tight">
                REAL-GUARD<span className="text-brand-orange">®</span>
              </div>
              <div className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/60">
                Admin
              </div>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden p-1 text-white/70" aria-label="Close menu">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <n.icon className="w-5 h-5 shrink-0" />
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <a
            href="/"
            className="text-[13px] text-white/60 hover:text-white transition-colors"
          >
            ← Back to public site
          </a>
        </div>
      </aside>
    </>
  );
}
