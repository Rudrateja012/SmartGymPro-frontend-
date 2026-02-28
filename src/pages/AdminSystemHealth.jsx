import { useState, useEffect } from 'react';
import { Activity, Server, Database, Shield, Cpu, RefreshCw, CheckCircle2 } from 'lucide-react';

const AdminSystemHealth = () => {
    const [loading, setLoading] = useState(true);
    const [lastUpdated, setLastUpdated] = useState(new Date());

    useEffect(() => {
        // Simulate initial system check
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const runDiagnostic = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setLastUpdated(new Date());
        }, 2000);
    };

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-heading font-bold text-white tracking-tight">System Health</h1>
                    <p className="text-slate-400 mt-2 text-sm text-balance">
                        Real-time monitoring of backend services, database connections, and API gateways.
                    </p>
                </div>

                <button
                    onClick={runDiagnostic}
                    disabled={loading}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-slate-700"
                >
                    <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
                    {loading ? "Running Diagnostics..." : "Refresh Status"}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HealthMetricCard
                    title="API Gateway"
                    value="99.9%"
                    status="Operational"
                    icon={Server}
                    color="emerald"
                    loading={loading}
                />
                <HealthMetricCard
                    title="Database (MySQL)"
                    value="14ms"
                    status="Connected"
                    icon={Database}
                    color="cyan"
                    loading={loading}
                />
                <HealthMetricCard
                    title="Authentication"
                    value="Active"
                    status="Secure JWT"
                    icon={Shield}
                    color="emerald"
                    loading={loading}
                />
                <HealthMetricCard
                    title="Server Load"
                    value="24%"
                    status="Optimal"
                    icon={Cpu}
                    color="cyan"
                    loading={loading}
                />
            </div>

            <div className="glass-dark rounded-3xl border border-slate-700/50 p-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
                        <Activity className="text-emerald-400" /> Recent System Events
                    </h2>
                    <span className="text-xs text-slate-500 font-mono">
                        Last checked: {lastUpdated.toLocaleTimeString()}
                    </span>
                </div>

                <div className="space-y-4">
                    {loading ? (
                        <div className="py-12 text-center text-slate-500">
                            <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin mx-auto mb-4"></div>
                            Querying system logs...
                        </div>
                    ) : (
                        <>
                            <EventLog time="Just now" message="Database connection pool refreshed automatically." type="info" />
                            <EventLog time="5 mins ago" message="Scheduled backup completed successfully (34MB)." type="success" />
                            <EventLog time="12 mins ago" message="High traffic spike detected on /api/users/clients endpoint. Handled properly." type="warning" />
                            <EventLog time="1 hour ago" message="JWT Signing key rotated according to security policy." type="info" />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

const HealthMetricCard = ({ title, value, status, icon: Icon, color, loading }) => (
    <div className="glass-dark rounded-3xl border border-slate-700/50 p-6 relative overflow-hidden group">
        <div className={`absolute -right-6 -top-6 w-32 h-32 bg-${color}-500/10 rounded-full blur-3xl group-hover:bg-${color}-500/20 transition-all duration-500`}></div>

        <div className="flex justify-between items-start mb-4 relative z-10">
            <div className={`p-3 rounded-2xl bg-${color}-500/10 border border-${color}-500/20 text-${color}-400`}>
                <Icon size={24} />
            </div>
            {!loading && <CheckCircle2 size={20} className="text-emerald-500" />}
        </div>

        <div className="relative z-10">
            <h3 className="text-slate-400 text-sm font-medium mb-1">{title}</h3>
            <div className="flex items-baseline gap-2">
                {loading ? (
                    <div className={`h-8 w-16 bg-slate-800 rounded animate-pulse`}></div>
                ) : (
                    <p className="text-3xl font-heading font-bold text-white tracking-tight">{value}</p>
                )}
            </div>
            <p className={`text-xs mt-2 font-medium ${loading ? 'text-slate-600' : `text-${color}-400`}`}>
                {loading ? 'Checking...' : status}
            </p>
        </div>
    </div>
);

const EventLog = ({ time, message, type }) => {
    const getIconColor = () => {
        switch (type) {
            case 'success': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
            case 'warning': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
            default: return 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20';
        }
    };

    return (
        <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-700/30 hover:bg-slate-800/50 transition-colors">
            <div className={`p-2 rounded-lg border flex-shrink-0 ${getIconColor()}`}>
                <Activity size={16} />
            </div>
            <div>
                <p className="text-sm text-slate-300 font-medium leading-relaxed">{message}</p>
                <p className="text-xs text-slate-500 mt-1 font-mono">{time}</p>
            </div>
        </div>
    );
};

export default AdminSystemHealth;
