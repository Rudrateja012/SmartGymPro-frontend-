import { useState, useEffect } from 'react';
import { Users, Search, Activity, Mail, Target, Smartphone } from 'lucide-react';
import { usersAPI } from '../services/api';

const AdminClients = () => {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadClients();
    }, []);

    const loadClients = async () => {
        try {
            const response = await usersAPI.getClients();
            setClients(response.data || []);
        } catch (error) {
            console.error('Error loading clients:', error);
            // Demo Data Fallback
            setClients([
                { id: 101, firstName: 'Marcus', lastName: 'Aurelius', email: 'marcus@stoic.gym', targetWeight: 80, currentWeight: 83.5 },
                { id: 102, firstName: 'Elena', lastName: 'Gilbert', email: 'elena@vamp.gym', targetWeight: 55, currentWeight: 58 },
                { id: 103, firstName: 'Bruce', lastName: 'Wayne', email: 'bruce@bat.gym', targetWeight: 95, currentWeight: 102 },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const filteredClients = clients.filter(c =>
        `${c.firstName} ${c.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-heading font-bold text-white tracking-tight">Client Directory</h1>
                    <p className="text-slate-400 mt-2 text-sm text-balance">
                        Manage all gym members, view contact details, and monitor system profiles.
                    </p>
                </div>

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search clients..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-3 bg-slate-900/80 border border-slate-700/50 rounded-xl w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm text-white"
                    />
                </div>
            </div>

            <div className="glass-dark rounded-3xl border border-slate-700/50 relative overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-900/60 border-b border-slate-700/50">
                                <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Member Profile</th>
                                <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Contact</th>
                                <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Weight Metrics</th>
                                <th className="px-8 py-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">System Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/80">
                            {loading ? (
                                <tr>
                                    <td colSpan="4" className="px-8 py-12 text-center text-slate-500">
                                        <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin mx-auto mb-4"></div>
                                        Syncing member data...
                                    </td>
                                </tr>
                            ) : filteredClients.length > 0 ? (
                                filteredClients.map((client) => (
                                    <tr key={client.id} className="hover:bg-slate-800/30 transition-colors">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center">
                                                    <span className="text-emerald-400 font-heading font-bold">
                                                        {client.firstName?.[0]}{client.lastName?.[0]}
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-white font-heading">{client.firstName} {client.lastName}</p>
                                                    <p className="text-xs text-slate-500 font-mono">ID: #{client.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-2 text-sm text-slate-300">
                                                <Mail className="w-4 h-4 text-emerald-500" />
                                                {client.email || 'No email provided'}
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="flex flex-col">
                                                    <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Current</span>
                                                    <span className="text-white font-medium flex items-center gap-1">
                                                        <Activity className="w-3 h-3 text-cyan-400" /> {client.currentWeight || '--'} kg
                                                    </span>
                                                </div>
                                                <div className="w-px h-8 bg-slate-700 mx-2"></div>
                                                <div className="flex flex-col">
                                                    <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Target</span>
                                                    <span className="text-white font-medium flex items-center gap-1">
                                                        <Target className="w-3 h-3 text-emerald-400" /> {client.targetWeight || '--'} kg
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                                <Smartphone className="w-3.5 h-3.5" /> App Connected
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-8 py-12 text-center text-slate-500">
                                        <Users className="w-12 h-12 mx-auto mb-3 text-slate-600 opacity-50" />
                                        <p className="text-lg font-heading font-medium text-slate-400">No Members Found</p>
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

export default AdminClients;
