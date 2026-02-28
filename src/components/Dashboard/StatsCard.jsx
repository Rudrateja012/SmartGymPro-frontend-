const StatsCard = ({ title, value, icon: Icon, color = 'emerald', trend }) => {
  const colorClasses = {
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 group-hover:border-emerald-500/50 shadow-emerald-500/10',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20 group-hover:border-amber-500/50 shadow-amber-500/10',
    red: 'bg-red-500/10 text-red-400 border-red-500/20 group-hover:border-red-500/50 shadow-red-500/10',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20 group-hover:border-blue-500/50 shadow-blue-500/10',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20 group-hover:border-purple-500/50 shadow-purple-500/10',
    cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20 group-hover:border-cyan-500/50 shadow-cyan-500/10',
  };

  return (
    <div className="group glass-dark rounded-2xl p-6 relative overflow-hidden card-hover">
      <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full blur-2xl opacity-20 transition-opacity group-hover:opacity-40 bg-${color}-500`}></div>

      <div className="flex items-center justify-between relative z-10">
        <div>
          <p className="text-sm font-medium text-slate-400 tracking-wide">{title}</p>
          <p className="text-3xl font-heading font-bold text-white mt-1 drop-shadow-sm">{value}</p>
          {trend && (
            <div className={`inline-flex items-center gap-1 text-xs font-semibold mt-3 px-2 py-1 rounded-md ${trend > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
              <span>{trend > 0 ? '↑' : '↓'}</span>
              <span>{Math.abs(trend)}% from last month</span>
            </div>
          )}
        </div>
        <div className={`p-4 rounded-2xl border transition-all duration-300 shadow-lg ${colorClasses[color]}`}>
          <Icon size={26} strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
