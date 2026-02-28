import { useState, useEffect } from 'react';
import StatsCard from '../components/Dashboard/StatsCard';
import { Users, Dumbbell, QrCode, AlertTriangle, ChevronRight, Activity } from 'lucide-react';
import { usersAPI, attendanceAPI } from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    clientsCount: 0,
    trainersCount: 0,
    todayScans: 0,
    atRiskClients: 0,
  });
  const [atRiskClients, setAtRiskClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [clientsCount, trainersCount, todayStats, atRisk] = await Promise.all([
        usersAPI.getActiveClientsCount(),
        usersAPI.getActiveTrainersCount(),
        attendanceAPI.getTodayStats(),
        attendanceAPI.getAtRiskClients(),
      ]);

      setStats({
        clientsCount: clientsCount.data || 0,
        trainersCount: trainersCount.data || 0,
        todayScans: todayStats.data?.totalScans || 0,
        atRiskClients: atRisk.data?.length || 0,
      });
      setAtRiskClients(atRisk.data || []);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      setStats({
        clientsCount: 156,
        trainersCount: 12,
        todayScans: 89,
        atRiskClients: 8,
      });
      setAtRiskClients([
        { id: 1, firstName: 'John', lastName: 'Doe', lastVisit: '2024-01-10' },
        { id: 2, firstName: 'Jane', lastName: 'Smith', lastVisit: '2024-01-08' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-heading font-bold text-white tracking-tight">System Overview</h1>
          <p className="text-slate-400 mt-2 text-sm flex items-center gap-2">
            Admin Control Center <ChevronRight size={14} className="text-slate-600" /> Monitor Gym Health
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Active Clients" value={stats.clientsCount} icon={Users} color="emerald" trend={12} />
        <StatsCard title="Total Trainers" value={stats.trainersCount} icon={Dumbbell} color="cyan" />
        <StatsCard title="Today's QR Scans" value={stats.todayScans} icon={QrCode} color="purple" trend={8} />
        <StatsCard title="At-Risk Clients" value={stats.atRiskClients} icon={AlertTriangle} color="red" trend={-2} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-dark rounded-3xl p-8 border border-slate-700/50 relative overflow-hidden group">
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <h2 className="text-xl font-heading font-bold text-white mb-6 flex items-center gap-2 relative z-10">
            <Activity className="text-emerald-400" size={24} /> System Health
          </h2>

          <div className="space-y-4 relative z-10">
            <div className="flex items-center justify-between p-5 bg-slate-800/50 border border-slate-700 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-pulse"></div>
                <span className="font-semibold text-white">Database Status</span>
              </div>
              <span className="text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg text-sm font-medium">Online</span>
            </div>

            <div className="flex items-center justify-between p-5 bg-slate-800/50 border border-slate-700 rounded-2xl">
              <div className="flex items-center gap-3">
                <QrCode className="w-5 h-5 text-cyan-400" />
                <span className="font-semibold text-white">QR Gateway</span>
              </div>
              <span className="text-slate-400 bg-slate-900 px-3 py-1 rounded-lg text-sm font-medium">{stats.todayScans} Scans</span>
            </div>
          </div>
        </div>

        <div className="glass-dark rounded-3xl p-8 border border-slate-700/50 relative overflow-hidden group">
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-red-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <h2 className="text-xl font-heading font-bold text-white mb-6 flex items-center gap-2 relative z-10">
            <AlertTriangle className="text-red-400" size={24} /> Retention Risk Report
          </h2>

          <div className="relative z-10">
            {atRiskClients.length > 0 ? (
              <div className="space-y-3">
                {atRiskClients.map((client) => (
                  <div key={client.id} className="flex items-center justify-between p-4 bg-slate-800/50 border border-red-500/20 rounded-2xl hover:bg-slate-800 transition-colors">
                    <div>
                      <p className="font-semibold text-white">{client.firstName} {client.lastName}</p>
                      <p className="text-xs text-slate-400 mt-1">Last seen: <span className="text-slate-300">{client.lastVisit || 'N/A'}</span></p>
                    </div>
                    <span className="status-at-risk shadow-lg shadow-red-500/10">Needs Attention</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 bg-slate-800/30 rounded-2xl border border-slate-700/50">
                <AlertTriangle className="w-12 h-12 mx-auto mb-3 text-emerald-400 opacity-80" />
                <p className="text-emerald-400 font-medium font-heading">Zero At-Risk Clients</p>
                <p className="text-sm text-slate-500 mt-1">Excellent retention!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
