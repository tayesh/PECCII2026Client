import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
    LayoutDashboard, 
    BarChart3, 
    UserX, 
    LogOut, 
    ChevronRight,
    ShieldCheck,
    Award
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://peccii.pust.ac.bd';

const AdminLayout = () => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await fetch(`${API_BASE_URL}/api/admin/logout`, {
                method: 'POST',
                credentials: 'include'
            });
            navigate('/admin/login');
        } catch (err) {
            console.error('Logout error:', err);
            navigate('/admin/login');
        }
    };

    const navItems = [
        { 
            path: '/admin/registrations', 
            name: 'Registrations', 
            icon: <LayoutDashboard size={20} />
        },
        { 
            path: '/admin/analytics', 
            name: 'Analytics', 
            icon: <BarChart3 size={20} />
        },
        { 
            path: '/admin/incomplete-profiles', 
            name: 'Incomplete Profiles', 
            icon: <UserX size={20} />
        },
        { 
            path: '/certificate', 
            name: 'Certificate', 
            icon: <Award size={20} />
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden lg:flex flex-col sticky top-0 h-screen">
                <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="bg-[#923330] p-2 rounded-lg">
                            <ShieldCheck className="text-white" size={20} />
                        </div>
                        <h1 className="text-xl font-black text-gray-900 tracking-tight">PECCII Admin</h1>
                    </div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Conference Management</p>
                </div>

                <nav className="flex-grow p-4 space-y-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => 
                                `flex items-center justify-between p-3 rounded-xl transition-all group ${
                                    isActive 
                                    ? 'bg-[#923330] text-white shadow-lg shadow-[#923330]/20' 
                                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                }`
                            }
                        >
                            <div className="flex items-center gap-3">
                                {item.icon}
                                <span className="text-sm font-bold">{item.name}</span>
                            </div>
                            <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <button 
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full p-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors font-bold text-sm"
                    >
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </aside>

            {/* Mobile Top Nav */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 px-4 py-2">
                <div className="flex justify-between items-center">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => 
                                `flex flex-col items-center p-2 rounded-lg transition-all ${
                                    isActive ? 'text-[#923330]' : 'text-gray-400'
                                }`
                            }
                        >
                            {item.icon}
                            <span className="text-[10px] font-bold mt-1">{item.name.split(' ')[0]}</span>
                        </NavLink>
                    ))}
                    <button 
                        onClick={handleLogout}
                        className="flex flex-col items-center p-2 text-red-500"
                    >
                        <LogOut size={20} />
                        <span className="text-[10px] font-bold mt-1">Logout</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-grow pb-20 lg:pb-0 overflow-x-hidden">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
