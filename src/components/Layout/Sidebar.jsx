import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  QrCode,
  PieChart,
  UserCheck,
  LogOut,
  Settings
} from 'lucide-react';

const Sidebar = () => {
  const { user, isAdmin, isTrainer, isClient, logout } = useAuth();

  const adminLinks = [
    { to: '/admin', icon: PieChart, label: 'Overview' },
    { to: '/admin/trainers', icon: Users, label: 'Trainers' },
    { to: '/admin/clients', icon: Dumbbell, label: 'Clients' },
    { to: '/admin/system-health', icon: LayoutDashboard, label: 'System Health' },
  ];

  const trainerLinks = [
    { to: '/trainer', icon: PieChart, label: 'Dashboard' },
    { to: '/trainer/clients', icon: Users, label: 'My Roster' },
    { to: '/trainer/scan', icon: QrCode, label: 'Scan Access' },
  ];

  const clientLinks = [
    { to: '/client', icon: LayoutDashboard, label: 'My Journey' },
    { to: '/settings', icon: Settings, label: 'Settings & Goals' },
  ];

  const links = isAdmin ? adminLinks : isTrainer ? trainerLinks : clientLinks;

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-slate-950/80 backdrop-blur-2xl border-r border-slate-800/60 flex flex-col z-50">

      {/* Brand Header */}
      <div className="px-8 py-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <Dumbbell className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold font-heading text-white tracking-tight leading-none mb-1">
            SmartGym<span className="text-emerald-400">Pro</span>
          </h1>
          <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Management System</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto w-full">
        <div className="px-4 py-2 mb-2">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Main Menu</p>
        </div>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `group flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 relative overflow-hidden ${isActive
                ? 'text-white bg-emerald-500/10 border border-emerald-500/20'
                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-emerald-600 rounded-r-md"></div>
                )}
                <link.icon
                  size={18}
                  className={`transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-emerald-400' : 'text-slate-500 group-hover:text-emerald-400'}`}
                />
                <span className="tracking-wide z-10 relative">{link.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User Footer */}
      <div className="p-4 m-4 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="flex items-center gap-3 mb-4 relative z-10">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 flex items-center justify-center shrink-0">
            <span className="text-sm font-bold text-white tracking-wider">
              {user?.firstName?.[0] || ''}{user?.lastName?.[0] || ''}
            </span>
          </div>
          <div className="overflow-hidden">
            <p className="font-semibold text-sm text-white truncate">{user?.firstName} {user?.lastName}</p>
            <p className="text-xs font-medium text-emerald-400 truncate">{user?.role}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 relative z-10">
          <NavLink to="/settings" className="flex items-center justify-center p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all border border-slate-700/50">
            <Settings size={16} />
          </NavLink>
          <button
            onClick={logout}
            className="flex items-center justify-center p-2 rounded-lg bg-slate-800 text-red-400 hover:text-white hover:bg-red-500/80 transition-all border border-slate-700/50"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
