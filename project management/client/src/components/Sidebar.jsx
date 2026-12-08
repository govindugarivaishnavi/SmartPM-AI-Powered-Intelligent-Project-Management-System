import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    Briefcase,
    CheckSquare,
    Settings,
    Sparkles,
    LogOut,
    ChevronRight,
    Users
} from 'lucide-react';

const Sidebar = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
        { name: 'Projects', icon: Briefcase, path: '/projects' },
        { name: 'Tasks', icon: CheckSquare, path: '/tasks' },
        { name: 'AI Assistant', icon: Sparkles, path: '/ai' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    return (
        <aside className="w-64 h-screen bg-white dark:bg-dark-surface border-r border-slate-200 dark:border-dark-border flex flex-col transition-all duration-300 font-inter">
            <div className="p-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                    <Sparkles className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-indigo-900 dark:text-white font-outfit tracking-tight">
                    SmartPM
                </span>
            </div>

            <nav className="flex-1 px-4 space-y-2 mt-4">
                {[
                    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
                    { name: 'Projects', icon: Briefcase, path: '/projects' },
                    { name: 'Sprint Board', icon: CheckSquare, path: '/sprint-board' },
                    { name: 'Team Workload', icon: Users, path: '/team-workload' },
                    { name: 'AI Insights', icon: Sparkles, path: '/ai-insights' },
                ].map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium
              ${isActive
                                ? 'bg-indigo-50 text-indigo-600'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'}
            `}
                    >
                        <item.icon className="w-5 h-5" />
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-100 dark:border-dark-border">
                <div className="mb-4 px-4 py-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl hidden xl:block">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Signed in as</p>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate">{user?.username}</p>
                </div>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors font-bold"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
