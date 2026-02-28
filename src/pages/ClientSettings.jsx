import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../services/api';
import { User, Ruler, Weight, Save, CheckCircle2, Target } from 'lucide-react';

const ClientSettings = () => {
    const { user, login, updateUser } = useAuth(); // We reuse context to update local user state
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        phone: user?.phone || '',
        targetWeight: user?.targetWeight || '',
        currentWeight: user?.currentWeight || '',
        height: user?.height || '',
        age: user?.age || ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Make real update to API
            const targetId = user.id || user.userId;
            const response = await usersAPI.update(targetId, formData);

            // Sync with current AuthContext session
            updateUser(response.data);

            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } catch (error) {
            console.error('Failed to update settings', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-12">
            <div>
                <h1 className="text-4xl font-heading font-bold text-white tracking-tight">Account Settings</h1>
                <p className="text-slate-400 mt-2 text-sm">Update your personal information and fitness goals.</p>
            </div>

            <div className="glass-dark rounded-3xl p-8 border border-slate-700/50 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">

                    {/* Personal Info Section */}
                    <div>
                        <h2 className="text-xl font-heading font-bold text-white mb-6 flex items-center gap-2">
                            <User className="text-cyan-400" size={20} /> Personal Information
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400">First Name</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400">Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400">Phone</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400">Age</label>
                                <input
                                    type="number"
                                    name="age"
                                    value={formData.age}
                                    onChange={handleChange}
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="h-px w-full bg-slate-700/50"></div>

                    {/* Fitness Goals Section */}
                    <div>
                        <h2 className="text-xl font-heading font-bold text-white mb-6 flex items-center gap-2">
                            <Target className="text-emerald-400" size={20} /> Fitness Metrics & Goals
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
                                    <Ruler size={14} className="text-slate-500" /> Height (cm)
                                </label>
                                <input
                                    type="number"
                                    name="height"
                                    value={formData.height}
                                    onChange={handleChange}
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
                                    <Weight size={14} className="text-slate-500" /> Current Weight (kg)
                                </label>
                                <input
                                    type="number"
                                    name="currentWeight"
                                    step="0.1"
                                    value={formData.currentWeight}
                                    onChange={handleChange}
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
                                    <Target size={14} className="text-slate-500" /> Goal Weight (kg)
                                </label>
                                <input
                                    type="number"
                                    name="targetWeight"
                                    step="0.1"
                                    value={formData.targetWeight}
                                    onChange={handleChange}
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 flex items-center justify-end gap-4">
                        {success && (
                            <span className="flex items-center gap-2 text-emerald-400 font-medium animate-fade-in">
                                <CheckCircle2 size={18} /> Settings saved successfully
                            </span>
                        )}
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-900 font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {loading ? 'Saving...' : <><Save size={18} /> Save Settings</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ClientSettings;
