import { useState, useEffect } from 'react';
import StatsCard from '../components/Dashboard/StatsCard';
import QRGenerator from '../components/QRCode/QRGenerator';
import PredictionChart from '../components/Charts/PredictionChart';
import AIDietPlan from '../components/Dashboard/AIDietPlan';
import UserProfile from '../components/Dashboard/UserProfile';
import { Target, Activity, Calendar, Plus, ChevronRight } from 'lucide-react';
import { weightLogsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const ClientDashboard = () => {
  const { user } = useAuth();
  const [prediction, setPrediction] = useState(null);
  const [weightLogs, setWeightLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newWeight, setNewWeight] = useState('');

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (user?.id) {
        // Fetch logs first (this must succeed)
        const logsData = await weightLogsAPI.getMyLogs();
        setWeightLogs(logsData.data || []);

        // Fetch predictions separately so it doesn't crash the dashboard if target weight isn't set
        try {
          const predictionData = await weightLogsAPI.getPrediction(user.id);
          setPrediction(predictionData.data);
        } catch (predError) {
          console.warn("Prediction could not be loaded (ensure target/current weights are set).");
          setPrediction(null);
        }
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogWeight = async (e) => {
    e.preventDefault();
    if (!newWeight) return;
    try {
      await weightLogsAPI.logWeight(parseFloat(newWeight));
      setNewWeight('');
      loadData();
    } catch (error) {
      console.error('Error logging weight:', error);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-heading font-bold text-white tracking-tight">Overview</h1>
          <p className="text-slate-400 mt-2 text-sm flex items-center gap-2">
            Welcome back <ChevronRight size={14} className="text-slate-600" /> Track your fitness progress
          </p>
        </div>
      </div>

      {/* User Profile Banner */}
      <UserProfile />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Current Weight"
          value={`${prediction?.currentWeight || user?.currentWeight || 0} kg`}
          icon={Activity}
          color="cyan"
          trend={-1.2}
        />
        <StatsCard
          title="Target Weight"
          value={`${prediction?.targetWeight || user?.targetWeight || 0} kg`}
          icon={Target}
          color="emerald"
        />
        <StatsCard
          title="Days to Goal"
          value={prediction?.daysToGoal > 0 ? prediction.daysToGoal : (prediction?.daysToGoal === 0 ? 'Reached!' : '-')}
          icon={Calendar}
          color={prediction?.daysToGoal > 0 ? 'emerald' : 'amber'}
        />
        <StatsCard
          title="Attendance Rate"
          value={`${prediction?.attendanceRate || 0}%`}
          icon={Activity}
          color="purple"
          trend={2.5}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Column: QR and Log Weight */}
        <div className="lg:col-span-1 space-y-6 flex flex-col">
          <QRGenerator userId={user?.id || 1} />

          <div className="glass-dark rounded-2xl p-6 border border-slate-700/50 flex-1 relative overflow-hidden group">
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-colors"></div>

            <h2 className="text-lg font-heading font-bold text-white mb-4 relative z-10">Log Today's Weight</h2>
            <form onSubmit={handleLogWeight} className="flex gap-3 relative z-10">
              <div className="relative flex-1">
                <input
                  type="number"
                  step="0.1"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  placeholder="e.g. 75.5"
                  className="w-full pl-4 pr-10 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all shadow-inner"
                  required
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium text-sm">kg</span>
              </div>
              <button
                type="submit"
                className="px-4 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 rounded-xl font-bold transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-1 shrink-0"
              >
                <Plus size={20} />
              </button>
            </form>

            {/* Quick visualization of last log */}
            {weightLogs.length > 0 && (
              <div className="mt-6 pt-6 border-t border-slate-700/50 relative z-10">
                <p className="text-xs text-slate-400 mb-2 font-medium uppercase tracking-wider">Last Logged</p>
                <div className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3 border border-slate-700">
                  <span className="font-semibold text-white">{weightLogs[0]?.weight} kg</span>
                  <span className="text-xs text-slate-500">{new Date(weightLogs[0]?.loggedAt).toLocaleDateString()}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: AI Chart, Status, & Diet Plan */}
        <div className="lg:col-span-2 space-y-6 flex flex-col">
          {/* AI Diet Plan Component */}
          <AIDietPlan />

          <div className="h-[400px]">
            <PredictionChart
              historicalData={prediction?.historicalData || []}
              predictedData={prediction?.predictedData || []}
              targetWeight={prediction?.targetWeight || user?.targetWeight || 0}
            />
          </div>

          <div className="glass-dark rounded-2xl p-6 border border-slate-700/50">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h2 className="text-lg font-heading font-bold text-white">Your Progress Assessment</h2>
              {prediction?.status && (
                <span className={`status-${prediction.status.toLowerCase().replace('_', '-')}`}>
                  {prediction.status.replace('_', ' ')}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Current</p>
                <p className="text-xl font-heading font-bold text-white">{prediction?.currentWeight || user?.currentWeight || 0} <span className="text-sm font-normal text-slate-500">kg</span></p>
              </div>
              <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Target</p>
                <p className="text-xl font-heading font-bold text-white">{prediction?.targetWeight || user?.targetWeight || 0} <span className="text-sm font-normal text-slate-500">kg</span></p>
              </div>
              <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors relative overflow-hidden group">
                <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Lost</p>
                <p className="text-xl font-heading font-bold text-emerald-400">
                  {prediction?.currentWeight && prediction?.targetWeight
                    ? Math.abs(prediction.currentWeight - prediction.targetWeight).toFixed(1)
                    : 0} <span className="text-sm font-normal text-slate-500">kg</span>
                </p>
              </div>
              <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Goal Date</p>
                <p className="text-sm font-bold text-white mt-1">
                  {prediction?.estimatedGoalDate || 'Calculating...'}
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ClientDashboard;
