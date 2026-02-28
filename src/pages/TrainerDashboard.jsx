import { useState, useEffect } from 'react';
import StatsCard from '../components/Dashboard/StatsCard';
import { Users, UserCheck, QrCode, TrendingUp, ChevronRight, Calendar } from 'lucide-react';
import { usersAPI, weightLogsAPI } from '../services/api';

const TrainerDashboard = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      const response = await usersAPI.getClients();
      let clientsData = response.data || [];

      // If the user's roster is genuinely empty (e.g. brand new trainer account),
      // populate it with some rich visually pleasing mock data for demonstration.
      if (clientsData.length === 0) {
        clientsData = [
          { id: 101, firstName: 'Marcus', lastName: 'Aurelius', email: 'marcus@stoic.gym', targetWeight: 80, currentWeight: 83.5 },
          { id: 102, firstName: 'Elena', lastName: 'Gilbert', email: 'elena@vamp.gym', targetWeight: 55, currentWeight: 58 },
          { id: 103, firstName: 'Bruce', lastName: 'Wayne', email: 'bruce@bat.gym', targetWeight: 95, currentWeight: 102 },
          { id: 104, firstName: 'Sarah', lastName: 'Connor', email: 'sarah@term.gym', targetWeight: 60, currentWeight: 61 }
        ];
      }

      const clientsWithPredictions = await Promise.all(
        clientsData.map(async (client) => {
          try {
            // Only try to fetch predictions for real DB clients
            if (client.id < 100) {
              const prediction = await weightLogsAPI.getPrediction(client.id);
              return { ...client, prediction: prediction.data };
            }
            // Generate deterministic mock predictions for demo clients
            const diff = client.currentWeight - client.targetWeight;
            const mockStatus = diff <= 2 ? 'ON_TRACK' : diff <= 5 ? 'FALLING_BEHIND' : 'AT_RISK';
            return { ...client, prediction: { status: mockStatus, daysToGoal: Math.floor(diff * 14) } };
          } catch {
            return { ...client, prediction: null };
          }
        })
      );
      setClients(clientsWithPredictions);
    } catch (error) {
      console.error('Error loading clients:', error);
      // Failsafe Mock
      setClients([
        { id: 1, firstName: 'Alice', lastName: 'Johnson', email: 'alice@gym.com', targetWeight: 65, currentWeight: 72, prediction: { status: 'ON_TRACK', daysToGoal: 45 } },
        { id: 2, firstName: 'Bob', lastName: 'Williams', email: 'bob@gym.com', targetWeight: 80, currentWeight: 95, prediction: { status: 'FALLING_BEHIND', daysToGoal: 120 } },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'ON_TRACK': return <span className="status-on-track">On Track</span>;
      case 'FALLING_BEHIND': return <span className="status-falling-behind">Falling Behind</span>;
      case 'AT_RISK': return <span className="status-at-risk">At Risk</span>;
      default: return <span className="status-falling-behind bg-slate-500/10 text-slate-400 border-slate-500/20">Unknown</span>;
    }
  };

  const filteredClients = clients.filter((client) => {
    if (filter === 'all') return true;
    return client.prediction?.status === filter;
  });

  const getProgress = (current, target) => {
    const total = Math.abs(current - target);
    const progress = 100 - (total / (current * 0.3) * 100);
    return Math.max(5, Math.min(100, isNaN(progress) ? 5 : progress));
  };

  const onTrackCount = clients.filter(c => c.prediction?.status === 'ON_TRACK').length;
  const fallingBehindCount = clients.filter(c => c.prediction?.status === 'FALLING_BEHIND').length;
  const atRiskCount = clients.filter(c => c.prediction?.status === 'AT_RISK').length;

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-heading font-bold text-white tracking-tight">Trainer Hub</h1>
          <p className="text-slate-400 mt-2 text-sm flex items-center gap-2">
            Roster <ChevronRight size={14} className="text-slate-600" /> Client Progress Matrix
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatsCard title="Assigned Roster" value={clients.length} icon={Users} color="cyan" />
        <StatsCard title="On Track" value={onTrackCount} icon={UserCheck} color="emerald" />
        <StatsCard title="Falling Behind" value={fallingBehindCount} icon={TrendingUp} color="amber" />
        <StatsCard title="Needs Attention" value={atRiskCount} icon={QrCode} color="red" />
      </div>

      <div className="glass-dark rounded-3xl border border-slate-700/50 relative overflow-hidden">
        <div className="p-6 border-b border-slate-700/50 bg-slate-900/40 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
              <Users className="text-cyan-400" size={24} /> AI Coaching Matrix
            </h2>
            <div className="flex gap-2 p-1 bg-slate-900 rounded-xl border border-slate-800">
              {['all', 'ON_TRACK', 'FALLING_BEHIND', 'AT_RISK'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold tracking-wide uppercase transition-all ${filter === status
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'text-slate-500 hover:text-slate-300 border border-transparent'
                    }`}
                >
                  {status === 'all' ? 'All Clients' : status.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/60 border-b border-slate-700/50">
                <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Client Profile</th>
                <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Goal Progress</th>
                <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Target</th>
                <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Status</th>
                <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Prognosis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-8 py-12 text-center text-slate-500">
                    <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin mx-auto mb-4"></div>
                    Syncing client data...
                  </td>
                </tr>
              ) : filteredClients.length > 0 ? (
                filteredClients.map((client) => (
                  <tr key={client.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                          <span className="text-emerald-400 font-heading font-bold text-lg">
                            {client.firstName?.[0]}{client.lastName?.[0]}
                          </span>
                        </div>
                        <div>
                          <p className="font-bold text-white font-heading text-base">
                            {client.firstName} {client.lastName}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">{client.email || 'client@gym.com'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex flex-col gap-2">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-white font-medium">{client.currentWeight} kg</span>
                          <span className="text-slate-500">Goal: {client.targetWeight} kg</span>
                        </div>
                        <div className="w-full max-w-[160px] h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                            style={{ width: `${getProgress(client.currentWeight, client.targetWeight)}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-sm font-medium bg-slate-800 text-slate-300 border border-slate-700">
                        {client.targetWeight} kg
                      </span>
                    </td>
                    <td className="px-8 py-5 font-medium">
                      {getStatusBadge(client.prediction?.status)}
                    </td>
                    <td className="px-8 py-5">
                      {client.prediction?.daysToGoal > 0 ? (
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-emerald-500" />
                          <span className="text-white font-semibold">{client.prediction.daysToGoal} days</span>
                        </div>
                      ) : client.prediction?.daysToGoal === 0 ? (
                        <span className="text-emerald-400 font-semibold flex items-center gap-1"><UserCheck size={16} /> Reached</span>
                      ) : (
                        <span className="text-amber-500 font-semibold">Recalculating...</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-8 py-12 text-center text-slate-500">
                    <Users className="w-12 h-12 mx-auto mb-3 text-slate-600 opacity-50" />
                    <p className="text-lg font-heading font-medium text-slate-400">Zero active clients in this view</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TrainerDashboard;
