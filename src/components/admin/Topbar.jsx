import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { LogOut, Menu } from '../Icons.jsx';

export default function Topbar({ title, onMenuClick }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login');
  };

  return (
    <header className="h-16 bg-white border-b border-brand-line flex items-center justify-between px-4 sm:px-6 sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 text-brand-navy"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="font-display font-semibold text-brand-navy text-lg">{title}</h1>
      </div>
      <div className="flex items-center gap-4">
        <span className="hidden sm:inline text-[13px] text-brand-ink/60">{user?.email}</span>
        <button
          onClick={handleLogout}
          className="btn-ghost !px-3 !py-2 text-sm"
          aria-label="Log out"
        >
          <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Log out</span>
        </button>
      </div>
    </header>
  );
}
