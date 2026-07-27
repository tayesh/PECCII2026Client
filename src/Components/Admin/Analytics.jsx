import React, { useState, useEffect } from 'react';
import { 
    Activity, 
    CreditCard, 
    UserCheck, 
    FileText, 
    Users, 
    Globe, 
    MapPin, 
    TrendingUp, 
    Clock, 
    CheckCircle2, 
    ArrowRight,
    RefreshCcw
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://peccii.pust.ac.bd';

const Analytics = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/api/admin/stats`, { credentials: 'include' });
            const result = await response.json();
            if (result.success) {
                setStats(result.data);
            } else {
                setError(result.message || 'Failed to fetch analytics');
            }
        } catch (err) {
            console.error('Analytics Fetch Error:', err);
            setError('Connection failed. Please verify admin session.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center font-mono">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#923330]"></div>
            <p className="mt-4 text-gray-500 uppercase tracking-widest text-xs">Generating Real-time Insights...</p>
        </div>
    );

    if (error) return (
        <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-red-100 max-w-md text-center">
                <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Activity className="text-red-500 w-8 h-8" />
                </div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">Analytics Access Error</h2>
                <p className="text-gray-500 text-sm mb-6">{error}</p>
                <button onClick={() => navigate('/admin/login')} className="bg-[#923330] text-white px-6 py-2 rounded-lg font-bold">Go to Login</button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 p-6 lg:p-12 font-sans">
            <div className="max-w-7xl mx-auto">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
                            <Activity className="text-[#923330] w-8 h-8" />
                            PECCII Admin Insights
                        </h1>
                        <p className="text-gray-500 text-sm mt-1">Real-time registration and financial oversight dashboard.</p>
                    </div>
                    <button 
                        onClick={fetchAnalytics}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all shadow-sm"
                    >
                        <RefreshCcw className="w-3 h-3" />
                        REFRESH DATA
                    </button>
                </div>

                {/* Primary Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <StatCard 
                        title="Total Revenue" 
                        value={`${stats.totalRevenue?.toLocaleString()} BDT`} 
                        icon={<CreditCard className="text-emerald-500" />} 
                        color="bg-emerald-50"
                        sub="Total successfully paid"
                    />
                    <StatCard 
                        title="Total Registrations" 
                        value={stats.totalPaid} 
                        icon={<Users className="text-blue-500" />} 
                        color="bg-blue-50"
                        sub={
                            <div className="flex gap-2">
                                <span>{stats.bdtCount} BDT</span>
                                <span>•</span>
                                <span>{stats.usdCount} USD</span>
                            </div>
                        }
                    />
                    <StatCard 
                        title="Papers Registered" 
                        value={stats.totalPapers} 
                        icon={<FileText className="text-purple-500" />} 
                        color="bg-purple-50"
                        sub="Includes multi-paper authors"
                    />
                    <StatCard 
                        title="Pending Phase 2" 
                        value={stats.incompleteProfiles} 
                        icon={<Clock className="text-amber-500" />} 
                        color="bg-amber-50"
                        sub="Profiles needing completion"
                    />
                </div>

                {/* Secondary Metrics & Distribution */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                    {/* Mode Distribution */}
                    <div className="lg:col-span-1 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6">Presentation Mode</h3>
                        <div className="space-y-6">
                            <DistributionBar label="Online (Virtual)" count={stats.online} total={stats.totalPaid - stats.incompleteProfiles} color="bg-cyan-500" icon={<Globe className="w-4 h-4" />} />
                            <DistributionBar label="Offline (In-Person)" count={stats.offline} total={stats.totalPaid - stats.incompleteProfiles} color="bg-[#923330]" icon={<MapPin className="w-4 h-4" />} />
                        </div>
                        <p className="mt-8 text-[10px] text-gray-400 italic">* Based on completed profiles only</p>
                    </div>

                    {/* Recent Payments Table */}
                    <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest">Recent Payments</h3>
                            <button onClick={() => navigate('/peadccminii/pecciiregistrations')} className="text-[#923330] text-[10px] font-bold flex items-center gap-1 hover:underline">
                                VIEW ALL <ArrowRight className="w-3 h-3" />
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="text-[10px] text-gray-400 uppercase border-b border-gray-50">
                                    <tr>
                                        <th className="pb-4">Author</th>
                                        <th className="pb-4">Transaction ID</th>
                                        <th className="pb-4">Amount</th>
                                        <th className="pb-4 text-right">Time</th>
                                    </tr>
                                </thead>
                                <tbody className="text-xs">
                                    {stats.recentPayments.map((p, idx) => (
                                        <tr key={idx} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                                            <td className="py-4 font-bold text-gray-800">{p.fullName}</td>
                                            <td className="py-4 font-mono text-gray-400">{p.transactionId.substring(0, 12)}...</td>
                                            <td className="py-4">
                                                <span className="font-bold text-emerald-600">{p.amount} {p.currency}</span>
                                            </td>
                                            <td className="py-4 text-right text-gray-400">
                                                {new Date(p.confirmedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Recent Completions */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest">Latest Profile Completions</h3>
                        <div className="flex gap-2">
                             <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-md">
                                <CheckCircle2 className="w-3 h-3" /> VERIFIED
                             </span>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {stats.recentCompletions.map((c, idx) => (
                            <div key={idx} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-[#923330]/20 transition-all group relative">
                                <div className="absolute top-3 right-3 flex items-center gap-1 text-[8px] text-gray-400 font-mono">
                                    <Clock className="w-2 h-2" />
                                    {c.updatedAt ? new Date(c.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'}
                                </div>
                                <p className="font-bold text-gray-800 truncate text-sm mb-1 pr-14">{c.fullName}</p>
                                <p className="text-[10px] text-gray-400 mb-2">{c.email}</p>
                                <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
                                    <span className="text-[9px] font-bold text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded capitalize">{c.presentationMode}</span>
                                    <span className="text-[9px] font-mono text-gray-400">PID: {c.paperId}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon, color, sub }) => (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-2xl ${color}`}>
                {icon}
            </div>
            <TrendingUp className="text-gray-200 w-4 h-4" />
        </div>
        <h4 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{title}</h4>
        <div className="text-2xl font-black text-gray-900 mb-1">{value}</div>
        <p className="text-[10px] text-gray-400">{sub}</p>
    </div>
);

const DistributionBar = ({ label, count, total, color, icon }) => {
    const percentage = total > 0 ? (count / total) * 100 : 0;
    return (
        <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-gray-600 flex items-center gap-2">
                    {icon} {label}
                </span>
                <span className="font-black text-gray-900">{count} <span className="text-gray-300 font-normal">/ {total}</span></span>
            </div>
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                <div 
                    className={`${color} h-full rounded-full transition-all duration-1000`} 
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
};

export default Analytics;
