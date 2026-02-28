import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Mail, Shield, CheckCircle2 } from 'lucide-react';

const UserProfile = () => {
  const { user } = useAuth();

  return (
    <div className="glass-dark rounded-3xl p-8 border border-slate-700/50 shadow-xl relative overflow-hidden group">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none transition-transform duration-700 group-hover:scale-110"></div>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
        <div className="relative">
          <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 p-0.5 shadow-lg shadow-emerald-500/20">
            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
              <span className="text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 to-cyan-400">
                {user?.firstName?.[0] || ''}{user?.lastName?.[0] || ''}
              </span>
            </div>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-slate-900 p-1.5 rounded-lg border-2 border-slate-900 shadow-sm shadow-emerald-500/50">
            <CheckCircle2 size={16} strokeWidth={3} />
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-heading font-bold text-white tracking-tight mb-2">
            {user?.firstName} {user?.lastName}
          </h2>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-4">
            <div className="flex items-center gap-2 bg-slate-800/50 border border-slate-700 px-3 py-1.5 rounded-lg">
              <Mail size={16} className="text-cyan-400" />
              <span className="text-sm font-medium text-slate-300">{user?.email || 'user@gym.com'}</span>
            </div>

            <div className="flex items-center gap-2 bg-slate-800/50 border border-slate-700 px-3 py-1.5 rounded-lg">
              <Shield size={16} className="text-emerald-400" />
              <span className="text-sm font-medium text-slate-300 uppercase tracking-widest">{user?.role || 'CLIENT'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
