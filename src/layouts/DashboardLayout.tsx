import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, LogOut, Building2 } from 'lucide-react';

export const DashboardLayout = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 fixed h-full z-10">
                <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-brand-navy rounded-lg flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="font-bold text-gray-900">i-reseaux</h1>
                            <p className="text-xs text-gray-500">Administration</p>
                        </div>
                    </div>
                </div>

                <nav className="p-4 space-y-1">
                    <NavLink
                        to="/dashboard"
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive
                                ? 'bg-brand-teal/10 text-brand-teal font-medium'
                                : 'text-gray-600 hover:bg-gray-50'
                            }`
                        }
                    >
                        <LayoutDashboard className="w-5 h-5" />
                        Vue d'ensemble
                    </NavLink>

                    <NavLink
                        to="/dashboard/controllers"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive
                                ? 'bg-brand-teal/10 text-brand-teal font-medium'
                                : 'text-gray-600 hover:bg-gray-50'
                            }`
                        }
                    >
                        <Users className="w-5 h-5" />
                        Contrôleurs
                    </NavLink>
                </nav>

                <div className="absolute bottom-0 w-full p-4 border-t border-gray-100">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 w-full transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Déconnexion
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                <Outlet />
            </main>
        </div>
    );
};
