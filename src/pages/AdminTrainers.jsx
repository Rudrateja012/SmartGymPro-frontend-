import { useState, useEffect } from 'react';
import { Users, Search, ShieldCheck, Mail, Calendar } from 'lucide-react';
import { usersAPI } from '../services/api';

const AdminTrainers = () => {
    const [trainers, setTrainers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadTrainers();
    }, []);

    const loadTrainers = async () => {
        try {
            const response = await usersAPI.getTrainers();
            setTrainers(response.data || []);
        } catch (error) {
            console.error('Error loading trainers:', error);
            // Demo Data Fallback
            setTrainers([
                { id: 10, firstName: 'Arnold', lastName: 'Schwarzenegger', email: 'arnold@gold.gym', role: 'TRAINER' },
                { id: 11, firstName: 'Jillian', lastName: 'Michaels', email: 'jillian@shred.gym', role: 'TRAINER' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const filteredTrainers = trainers.filter(t =>
        `${t.firstName} ${t.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-heading font-bold text-white tracking-tight">Trainer Directory</h1>
                    <p className="text-slate-400 mt-2 text-sm text-balance">
                        Manage your coaching staff and view their activity statuses.
                    </p>
                </div>

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search trainers..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-3 bg-slate-900/80 border border-slate-700/50 rounded-xl w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all text-sm text-white"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {loading ? (
                    <div className="col-span-full py-20 text-center">
                        <div className="w-12 h-12 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin mx-auto"></div>
                        <p className="text-slate-400 mt-4 text-sm font-medium animate-pulse">Loading staff records...</p>
                    </div>
                ) : filteredTrainers.length > 0 ? (
                    filteredTrainers.map(trainer => (
                        <div key={trainer.id} className="glass-dark rounded-3xl border border-slate-700/50 p-6 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 shadow-xl hover:shadow-cyan-500/10">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                            <div className="flex items-start justify-between mb-6 relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 text-white font-heading font-bold text-xl">
                                    {trainer.firstName?.[0]}{trainer.lastName?.[0]}
                                </div>
                                <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide flex items-center gap-1">
                                    <ShieldCheck size={14} /> Active
                                </span>
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-xl font-heading font-bold text-white tracking-tight">{trainer.firstName} {trainer.lastName}</h3>
                                <div className="space-y-2 mt-4">
                                    <p className="text-sm border flex items-center gap-2 border-slate-800 bg-slate-900/50 rounded-lg p-2 text-slate-400">
                                        <Mail size={14} className="text-slate-500" /> {trainer.email}
                                    </p>
                                    <p className="text-sm border flex items-center gap-2 border-slate-800 bg-slate-900/50 rounded-lg p-2 text-slate-400">
                                        <Users size={14} className="text-slate-500" /> System ID: <span className="font-mono text-cyan-400 ml-auto">#{trainer.id}</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-20 text-center glass-dark rounded-3xl border-dashed border-2 border-slate-700">
                        <Users className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                        <h3 className="text-xl font-heading font-bold text-white">No Trainers Found</h3>
                        <p className="text-slate-400 text-sm mt-2">Adjust your search or add new trainers to the system.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminTrainers;
